import 'server-only'

import { prisma } from '@/core/lib/db'
import { isOpenLive } from '@/core/lib/lives/rules/permissions'
import { conflict, forbidden, notFound } from '@/core/lib/errors'
import { activeCoordinatorIds } from '@/core/lib/lives/coordination'
import { livePermissions } from '@/core/lib/lives/rules/permissions'
import { respondToRollCall } from '@/core/services/calendar/attendance'
import { connectedArrivals } from '@/core/services/lives/team/PresenceService'
import { syncJuniorLives } from '@/core/services/academy/parkour/LiveCountService'
import { scopedWhere } from '@/core/services/auth/ScopeService'
import type { AccessScope } from '@/core/services/auth/ScopeService'
import type { LiveRoster } from '@/types/live/lives'
import { AcademyJuniorStatuses } from '@/utils/constants/training/academy'
import { LEADERSHIP_ROLES, MemberRoles } from '@/utils/constants/access/hierarchy'
import { LiveStatuses } from '@/utils/constants/live/lives'
import type { LiveStatusName } from '@/utils/constants/live/lives'
import type { PermissionName } from '@/utils/constants/access/permissions'
import { Permissions } from '@/utils/constants/access/permissions'
import { CALENDAR_COPY } from '@/declarations/calendar/copy'
import type { AttendanceStatusName } from '@/utils/constants/organisation/workflow'

// Permissions that see who is connected
const SUPERVISORS: PermissionName[] = [
  Permissions.LiveRoster,
  Permissions.LiveInspect,
  Permissions.LiveFocus,
]

/**
 * Load a live inside the perimeter
 * @param {string} id - Live identifier
 * @param {AccessScope} scope - Viewer perimeter
 * @return {Promise<object>} - Live row
 */

const liveInScope = async (id: string, scope: AccessScope) => {
  const live = await prisma.live.findFirst({
    where: scopedWhere('live', scope, { id }),
    select: { id: true, status: true, coordinations: true, calendarEventId: true },
  })
  if (!live) throw notFound()

  return live
}

/**
 * Read the roll-call of one live
 * @param {string} id - Live identifier
 * @param {AccessScope} scope - Viewer perimeter
 * @param {string} viewerId - Signed-in member
 * @param {PermissionName[]} held - Permissions held
 * @param {boolean} [withLeadership] - Mod View lists Responsables too
 * @return {Promise<LiveRoster>} - Roll-call
 */

export const readLiveRoster = async (
  id: string,
  scope: AccessScope,
  viewerId: string,
  held: PermissionName[],
  withLeadership = false
): Promise<LiveRoster> => {
  const live = await liveInScope(id, scope)
  const permissions = livePermissions(
    {
      coordinatorIds: activeCoordinatorIds(
        live.coordinations,
        new Date(),
        live.status as LiveStatusName
      ),
      status: live.status as LiveStatusName,
    },
    viewerId,
    held
  )

  const rows = live.calendarEventId
    ? await prisma.eventAttendance.findMany({
        where: {
          eventId: live.calendarEventId,
          // Only the Mod View lists Responsables
          ...(withLeadership ? {} : { account: { role: { notIn: LEADERSHIP_ROLES } } }),
        },
        select: {
          status: true,
          availableFrom: true,
          account: {
            select: {
              id: true,
              displayName: true,
              avatarUrl: true,
              role: true,
              academyJuniors: {
                where: { status: AcademyJuniorStatuses.Active },
                select: { id: true },
              },
            },
          },
        },
        orderBy: { account: { displayName: 'asc' } },
      })
    : []

  const reinforced = new Set(
    (
      await prisma.liveMember.findMany({
        where: { liveId: live.id, reinforcement: true },
        select: { accountId: true },
      })
    ).map((member) => member.accountId)
  )

  const arrivals = SUPERVISORS.some((name) => permissions.includes(name))
    ? await connectedArrivals(live.id)
    : {}

  return {
    liveId: live.id,
    // Cancelled live keeps roll-call frozen
    canManage:
      permissions.includes(Permissions.LiveRoster) && live.status !== LiveStatuses.Cancelled,
    // Mod View membership stays with supervisor
    connectedIds: Object.keys(arrivals),
    arrivals,
    people: rows.map((row) => ({
      id: row.account.id,
      name: row.account.displayName,
      avatar: row.account.avatarUrl,
      status: row.status as AttendanceStatusName,
      // Trade change counts for PIM too
      isJunior: row.account.role === MemberRoles.Junior || row.account.academyJuniors.length > 0,
      isReinforcement: reinforced.has(row.account.id),
      // Planned hours stay with coordinators & Responsables
      plannedFrom: permissions.includes(Permissions.LiveRoster)
        ? (row.availableFrom?.toISOString() ?? null)
        : null,
    })),
  }
}

/**
 * Move convened member on roll-call
 * @param {Object} input - Move
 * @param {string} input.id - Live identifier
 * @param {string} input.accountId - Member moved
 * @param {AttendanceStatusName} input.status - Column dropped on
 * @param {AccessScope} input.scope - Viewer perimeter
 * @param {string} input.viewerId - Signed-in member
 * @param {PermissionName[]} input.held - Permissions held
 * @return {Promise<LiveRoster>} - Roll-call after the move
 */

export const moveOnRoster = async ({
  id,
  accountId,
  status,
  scope,
  viewerId,
  held,
}: {
  id: string
  accountId: string
  status: AttendanceStatusName
  scope: AccessScope
  viewerId: string
  held: PermissionName[]
}): Promise<LiveRoster> => {
  const roster = await readLiveRoster(id, scope, viewerId, held, true)
  if (!roster.canManage) throw forbidden()

  const live = await liveInScope(id, scope)
  if (!live.calendarEventId) throw conflict()

  // Convened member holds seat to move
  const row = await prisma.eventAttendance.findUnique({
    where: { eventId_accountId: { eventId: live.calendarEventId, accountId } },
    select: { id: true, respondedAt: true },
  })
  if (!row) throw notFound()

  await prisma.eventAttendance.update({
    where: { id: row.id },
    data: { status, respondedAt: row.respondedAt ?? new Date() },
  })

  await syncJuniorLives([accountId])

  return readLiveRoster(id, scope, viewerId, held, true)
}

/**
 * Record viewer roll-call answer
 * @param {string} id - Live identifier
 * @param {AccessScope} scope - Viewer perimeter
 * @param {string} viewerId - Signed-in member
 * @param {AttendanceStatusName} status - Present or absent
 * @param {{ from: Date, to: Date } | null} [hours] - Hours expected to be there
 * @return {Promise<void>} - Recorded
 */

export const answerOwnPresence = async (
  id: string,
  scope: AccessScope,
  viewerId: string,
  status: AttendanceStatusName,
  hours: { from: Date; to: Date } | null = null
): Promise<void> => {
  const live = await liveInScope(id, scope)
  // Seats only while live open
  if (!live.calendarEventId || !isOpenLive(live.status as LiveStatusName)) {
    throw conflict(CALENDAR_COPY.rollCallClosed)
  }

  // Unconvened member takes seat by answer
  await prisma.eventAttendance.upsert({
    where: { eventId_accountId: { eventId: live.calendarEventId, accountId: viewerId } },
    create: { eventId: live.calendarEventId, accountId: viewerId },
    update: {},
  })

  await respondToRollCall({
    eventId: live.calendarEventId,
    accountId: viewerId,
    status,
    canManage: false,
    hours,
  })
}
