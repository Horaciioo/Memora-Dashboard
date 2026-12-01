import type { Metadata } from 'next'
import { LiveClosedNotice } from '@/composites/lives/notices/LiveClosedNotice'
import { LiveDeniedNotice } from '@/composites/lives/notices/LiveDeniedNotice'
import { LiveGate } from '@/composites/lives/gate/LiveGate'
import { LiveModView } from '@/composites/modview/LiveModView'
import { activeCoordinatorIds } from '@/core/lib/lives/coordination'
import { focusableMembers } from '@/core/services/lives/modview/FocusService'
import { readPanelMemory } from '@/core/services/lives/monitoring/LiveInsightService'
import { readLive } from '@/core/services/lives/LiveService'
import { channelAccess, listModViewCreators } from '@/core/services/lives/modview/ModViewService'
import { listLevels, readCurrentState } from '@/core/services/livecon/LiveconService'
import { readPanel } from '@/core/services/sanctions/SanctionService'
import { requirePermission } from '@/core/wrappers/requireUser'
import { levelOfCreator } from '@/declarations/livecon/levels'
import { LIVE_COPY } from '@/declarations/lives/copy'
import { MODVIEW_PAGE } from '@/declarations/ui/variants'
import { MemberRoles } from '@/utils/constants/access/hierarchy'
import { LivePlatforms } from '@/utils/constants/live/lives'
import { SanctionPanels } from '@/utils/constants/live/moderation'
import { Permissions } from '@/utils/constants/access/permissions'

/**
 * Name the browser tab after the creator
 * @param {Object} context - Route context
 * @param {Promise<{ id: string }>} context.params - Live identifier
 * @return {Promise<Metadata>} - Page metadata
 */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params

  try {
    const { session, scope } = await requirePermission(Permissions.LiveRead)
    const { youtuber } = await readLive(id, await scope(), session.id, session.permissions)

    return {
      title: LIVE_COPY.modViewTab.replace('{name}', youtuber.name),
    }
  } catch {
    // A live out of reach keeps the page's own title
    return { title: LIVE_COPY.title }
  }
}

/**
 * Mod View of one live
 * @param {Object} props - Route props
 * @param {Promise<{ id: string }>} props.params - Live identifier
 * @return {Promise<JSX.Element>} - Live page
 */

export default async function LivePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { session, scope } = await requirePermission(Permissions.LiveRead)
  const perimeter = await scope()

  const live = await readLive(id, perimeter, session.id, session.permissions)

  // Closed lives stay unavailable
  if (live.access === 'over') {
    return (
      <div className={MODVIEW_PAGE.wrapper}>
        <h1 className={MODVIEW_PAGE.title}>{`${LIVE_COPY.title}, ${live.youtuber.name}`}</h1>
        <LiveClosedNotice live={live} />
      </div>
    )
  }

  // Only a moderator of the channel enters
  const verdict = await channelAccess(session.id, live)
  if (!verdict.allowed) {
    return (
      <div className={MODVIEW_PAGE.wrapper}>
        <h1 className={MODVIEW_PAGE.title}>{`${LIVE_COPY.title}, ${live.youtuber.name}`}</h1>
        <LiveDeniedNotice notice={verdict.notice} />
      </div>
    )
  }

  // Panel of the creator at the level in force
  const [levels, state, creators] = await Promise.all([
    listLevels(),
    readCurrentState(perimeter),
    listModViewCreators(perimeter),
  ])
  const creatorLevel = levelOfCreator(state, live.youtuber.id)?.level ?? levels[0] ?? null
  const inForce = creatorLevel?.id ?? null
  const panel = await readPanel(
    perimeter,
    live.youtuber.id,
    live.platform === LivePlatforms.Twitch ? SanctionPanels.Twitch : SanctionPanels.Youtube,
    inForce
  )

  // Rungs already applied
  const memberIds = live.members.map((member) => member.id)
  const [memory, focusable] = await Promise.all([
    readPanelMemory(live.youtuber.id),
    focusableMembers(memberIds, session.role, session.id),
  ])
  const canEdit = live.permissions.includes(Permissions.LiveAnnounce) || live.isCoordinating

  return (
    <div className={MODVIEW_PAGE.wrapper}>
      <h1 className={MODVIEW_PAGE.title}>{`${LIVE_COPY.title}, ${live.youtuber.name}`}</h1>
      <LiveGate live={live} canEdit={canEdit}>
        <LiveModView
          live={live}
          creators={creators}
          panel={panel}
          fallbackLevel={creatorLevel ? { name: creatorLevel.name, icon: creatorLevel.icon } : null}
          tools={{
            id: live.id,
            viewerId: session.id,
            members: live.members,
            focusable,
            coordinatorIds: activeCoordinatorIds(
              live.coordinators.map((seat) => ({
                accountId: seat.person.id,
                status: seat.status,
                startsAt: null,
                endsAt: seat.endsAt ? new Date(seat.endsAt) : null,
              })),
              new Date(),
              live.status
            ),
            canEnd: canEdit,
            isJunior: session.role === MemberRoles.Junior,
            initialMemory: memory,
          }}
        />
      </LiveGate>
    </div>
  )
}
