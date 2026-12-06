import { MemberParticipation } from '@/composites/members/MemberParticipation'
import type { ParticipantIdentity } from '@/composites/members/MemberParticipation'
import { Section } from '@/components/structures/page/Section'
import { MEMBER_FILE } from '@/declarations/ui/blocks'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { HOME_STYLES, TASK_LIST } from '@/declarations/ui/variants'
import type { MemberParticipation as Participation } from '@/types/people/members'
import { ModeratingNow } from '@/composites/shared/ModeratingNow'
import type { ModeratingNowView } from '@/types/live/moderation'
import { playPresenceLabel } from '@/core/lib/play/room/presence'
import type { PlayPresence } from '@/types/games/play/lobby'
import { cn } from '@/utils/classnames'

export interface MemberOverviewProps {
  member: ParticipantIdentity
  canManageSeats: boolean
  moderating: ModeratingNowView | null
  participations: Participation[]
  functions: string[]
  playPresence: PlayPresence | null
  onNavigate: (tab: string) => void
}

/**
 * What the member does now
 * @param {ParticipantIdentity} member - Member the file belongs to
 * @param {boolean} canManageSeats - Viewer may act on temporary seats
 * @param {ModeratingNowView | null} moderating - Live moderated now
 * @param {Participation[]} participations - Sessions joined
 * @param {string[]} functions - Names of the functions held
 * @param {PlayPresence | null} playPresence - Game they sit in
 * @param {(tab: string) => void} onNavigate - Opens another tab
 * @return {JSX.Element}
 */

export const MemberOverview = ({
  member,
  canManageSeats,
  moderating,
  participations,
  functions,
  playPresence,
  onNavigate,
}: MemberOverviewProps) => {
  const PlayIcon = ICONS.play
  return (
    <div className={MEMBER_FILE.main}>
      {moderating && <ModeratingNow live={moderating} />}
      {playPresence && (
        <Section raised>
          <div className={HOME_STYLES.line}>
            <PlayIcon
              className={cn(HOME_STYLES.chipIcon, 'shrink-0 text-[var(--color-ink-accent)]')}
              aria-hidden="true"
            />
            <span className={TASK_LIST.body}>
              <span className={TASK_LIST.title}>{playPresenceLabel(playPresence)}</span>
            </span>
          </div>
        </Section>
      )}

      <MemberParticipation
        member={member}
        participations={participations}
        functions={functions}
        canManageSeats={canManageSeats}
        onNavigate={onNavigate}
      />
    </div>
  )
}
