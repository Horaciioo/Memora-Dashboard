'use client'

import { useState } from 'react'

import { Section } from '@/components/structures/page/Section'
import { ConfirmDialog } from '@/components/structures/overlays/ConfirmDialog'
import { useSessionState } from '@/composites/academy/session/SessionFileContext'
import { AdminCell } from '@/composites/shared/AdminCell'
import { SessionState } from '@/composites/shared/SessionState'
import { useSteering } from '@/core/hooks/data/academy/useSteering'
import { steerState } from '@/core/lib/academy/journey/steering'
import type { SteerState } from '@/core/lib/academy/journey/steering'
import {
  STEERING_CARDS,
  STEERING_COPY,
  STEERING_SECTIONS,
  STEERING_STATE_COPY,
} from '@/declarations/academy/steering'
import type { SteeringCard } from '@/declarations/academy/steering'
import { MEMBER_ADMIN } from '@/declarations/ui/variants'
import { AcademySessionStatuses } from '@/utils/constants/training/academy'

/**
 * Line counting who a gesture concerns
 * @param {SteeringCard} card - Gesture
 * @param {SteerState} state - Counts
 * @param {{ running: boolean, secondPeriodOpen: boolean }} promotion - Promotion state
 * @return {string} - Line
 */

const tallyLine = (
  card: SteeringCard,
  state: SteerState,
  promotion: { running: boolean; secondPeriodOpen: boolean }
): string => {
  if (!promotion.running) return STEERING_COPY.notRunning
  if (card.key === 'secondPeriod' && promotion.secondPeriodOpen) return STEERING_COPY.alreadyOpen

  if (state.moves === 0) return STEERING_COPY.nobody
  const moved = card.tally(state.moves)

  return state.waits > 0 ? `${moved}, ${STEERING_COPY.waits(state.waits)}` : moved
}

/**
 * Whole promotion gestures
 * @return {JSX.Element}
 */

export const AdminTab = () => {
  const { detail, session } = useSessionState()
  const { isSaving, steer } = useSteering(detail.summary.id)
  const [pending, setPending] = useState<SteeringCard | null>(null)

  const seats = session.juniors.map((junior) => ({
    phase: junior.phase,
    hasReferent: junior.referent !== null,
  }))
  const promotion = {
    running: detail.summary.status === AcademySessionStatuses.Running,
    secondPeriodOpen: detail.summary.secondPeriodAt !== null,
  }

  const renderCell = (card: SteeringCard) => {
    const state = steerState(card.key, seats, promotion)

    return (
      <AdminCell
        key={card.key}
        label={card.button}
        note={card.note}
        detail={tallyLine(card, state, promotion)}
        disabled={!state.enabled}
        onClick={() => setPending(card)}
      />
    )
  }

  return (
    <div className={MEMBER_ADMIN.stack}>
      <Section title={STEERING_COPY.sectionState} raised>
        <SessionState
          sentence={STEERING_STATE_COPY[promotion.running ? 'running' : 'stopped']}
          tone={promotion.running ? 'success' : 'caution'}
          idLabel={STEERING_COPY.sessionId}
          sessionId={detail.summary.id}
        />
      </Section>
      {STEERING_SECTIONS.map((section) => (
        <Section key={section.title} title={section.title} raised>
          <div className={MEMBER_ADMIN.split}>
            {STEERING_CARDS.filter((card) => section.keys.includes(card.key)).map(renderCell)}
          </div>
        </Section>
      ))}

      <ConfirmDialog
        open={pending !== null}
        title={pending?.title ?? ''}
        description={pending?.confirm ?? ''}
        pending={isSaving}
        onCancel={() => setPending(null)}
        onConfirm={async () => {
          if (pending) await steer(pending.key)
          setPending(null)
        }}
      />
    </div>
  )
}
