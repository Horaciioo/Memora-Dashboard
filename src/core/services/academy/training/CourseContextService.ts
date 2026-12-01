import 'server-only'

import { prisma } from '@/core/lib/db'
import { listLevels } from '@/core/services/livecon/LiveconService'
import { readPanel } from '@/core/services/sanctions/SanctionService'
import type { AccessScope } from '@/core/services/auth/ScopeService'
import { COURSE_COPY } from '@/declarations/academy/copy'
import { LIVE_FUNCTIONS } from '@/declarations/lives/registries'
import type { CourseContext, CourseLiveconLevel } from '@/types/training/courses'
import { GONE_MEMBER_STATUSES, MemberRoles } from '@/utils/constants/access/hierarchy'
import { SanctionPanels } from '@/utils/constants/live/moderation'

/**
 * Names standing on each rung of the decision ladder
 * @return {Promise<CourseContext['ladder']>} - Admins and live responsables
 */

const readLadder = async (): Promise<CourseContext['ladder']> => {
  const active = { status: { notIn: GONE_MEMBER_STATUSES } }

  const [admins, leads] = await Promise.all([
    prisma.account.findMany({
      where: { ...active, role: MemberRoles.Admin },
      select: { displayName: true },
      orderBy: { joinedAt: 'asc' },
    }),
    prisma.account.findMany({
      where: { ...active, role: MemberRoles.Responsable },
      select: {
        displayName: true,
        functions: { select: { jobFunction: { select: { name: true } } } },
      },
      orderBy: { displayName: 'asc' },
    }),
  ])

  // Live responsables first
  const live = leads.filter((lead) =>
    lead.functions.some((held) => LIVE_FUNCTIONS.includes(held.jobFunction.name))
  )

  return {
    admins: admins.map((admin) => admin.displayName),
    responsables: (live.length > 0 ? live : leads).map((lead) => lead.displayName),
  }
}

/**
 * Creator the course is about: the first in reach holding a Twitch panel
 * @param {AccessScope} scope - Learner perimeter
 * @return {Promise<{ id: string, name: string } | null>} - Creator, if any
 */

const readCreator = async (scope: AccessScope): Promise<{ id: string; name: string } | null> => {
  const creators = await prisma.sanctionOffense.findMany({
    where: { panel: SanctionPanels.Twitch, archived: false },
    select: { youtuberId: true },
    distinct: ['youtuberId'],
  })
  const creatorId =
    creators.find((row) => scope.isGlobal || scope.youtuberIds.includes(row.youtuberId))
      ?.youtuberId ?? creators[0]?.youtuberId
  if (!creatorId) return null

  const creator = await prisma.youtuber.findUnique({
    where: { id: creatorId },
    select: { name: true },
  })

  return creator ? { id: creatorId, name: creator.name } : null
}

/**
 * Levels with every offence of the creator's Twitch panel
 * @param {AccessScope} scope - Learner perimeter
 * @param {string | null} creatorId - Creator the panel belongs to
 * @return {Promise<CourseLiveconLevel[]>} - Levels
 */

const readLivecon = async (
  scope: AccessScope,
  creatorId: string | null
): Promise<CourseLiveconLevel[]> => {
  const levels = await listLevels()

  return Promise.all(
    levels.map(async (level) => {
      const panel = creatorId
        ? await readPanel({ ...scope, isGlobal: true }, creatorId, SanctionPanels.Twitch, level.id)
        : null

      return {
        level: level.level,
        name: level.name,
        icon: level.icon,
        accent: level.accent,
        samples: (panel?.offenses ?? []).map((offense) => ({
          offense: offense.name,
          measures: offense.firstRung?.measures.map((measure) => measure.name) ?? [],
        })),
      }
    })
  )
}

/**
 * Read what a course needs from the database
 * @param {AccessScope} scope - Learner perimeter
 * @return {Promise<CourseContext>} - Course context
 */

export const readCourseContext = async (scope: AccessScope): Promise<CourseContext> => {
  const creator = await readCreator(scope)
  const [ladder, livecon] = await Promise.all([
    readLadder(),
    readLivecon(scope, creator?.id ?? null),
  ])

  return { ladder, livecon, creator: creator?.name ?? COURSE_COPY.defaultCreator }
}
