'use client'

import type { ActRunner, GateCheck } from '@/composites/modview/types'
import { VoteBanner } from '@/composites/modview/votes/VoteBanner'
import { pollTotal, voteShare } from '@/core/lib/modview/votes/poll'
import { MODVIEW_POLL_COPY } from '@/declarations/modview/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { MODVIEW_POLL } from '@/declarations/ui/variants'
import type { LivePoll } from '@/types/live/modview'
import { cn } from '@/utils/classnames'
import { countOf } from '@/utils/format/domains/modview'

export interface PollBarProps {
  poll: LivePoll
  gate: GateCheck
  onAct: ActRunner
}

/**
 * Running poll above the chat: time, votes per choice and who launched it
 * @param {LivePoll} poll - Poll
 * @param {GateCheck} gate - Permission check
 * @param {ActRunner} onAct - Gesture runner
 * @return {JSX.Element}
 */

export const PollBar = ({ poll, gate, onAct }: PollBarProps) => {
  const isActive = poll.status === 'active'
  const total = pollTotal(poll)
  const top = Math.max(...poll.choices.map((choice) => choice.votes))
  const canEnd = isActive && gate({ kind: 'pollEnd', pollId: poll.id }).allowed

  return (
    <VoteBanner
      icon={ICONS.modPoll}
      label={MODVIEW_POLL_COPY.title}
      heading={isActive ? MODVIEW_POLL_COPY.title : MODVIEW_POLL_COPY.results}
      startedBy={poll.startedBy}
      title={poll.title}
      window={isActive ? { startedAt: poll.startedAt, endsAt: poll.endsAt } : null}
      total={countOf(total, MODVIEW_POLL_COPY.voter, MODVIEW_POLL_COPY.voters)}
      closed={MODVIEW_POLL_COPY.finished}
      action={
        canEnd && (
          <button
            type="button"
            className={MODVIEW_POLL.end}
            onClick={() => onAct({ kind: 'pollEnd', pollId: poll.id })}
          >
            {MODVIEW_POLL_COPY.end}
          </button>
        )
      }
    >
      <ul className={MODVIEW_POLL.choices}>
        {poll.choices.map((choice) => {
          const share = voteShare(choice.votes, total)
          const leads = total > 0 && choice.votes === top

          return (
            <li key={choice.id} className={MODVIEW_POLL.choice}>
              <div
                className={cn(
                  MODVIEW_POLL.choiceFill,
                  leads ? MODVIEW_POLL.choiceFillTop : MODVIEW_POLL.choiceFillRest
                )}
                style={{ width: `${share}%` }}
              />
              <span className={MODVIEW_POLL.choiceName}>{choice.title}</span>
              <span className={MODVIEW_POLL.choiceVotes}>
                {countOf(choice.votes, MODVIEW_POLL_COPY.vote, MODVIEW_POLL_COPY.votes)}
              </span>
              <span className={MODVIEW_POLL.choiceShare}>{`${share} %`}</span>
            </li>
          )
        })}
      </ul>
    </VoteBanner>
  )
}
