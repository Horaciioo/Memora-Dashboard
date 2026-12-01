'use client'

import { useState } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { Section } from '@/components/structures/page/Section'
import { ConfirmDialog } from '@/components/structures/overlays/ConfirmDialog'
import { useSessionState } from '@/composites/academy/session/SessionFileContext'
import { useSteering } from '@/core/hooks/data/academy/useSteering'
import { steerState } from '@/core/lib/academy/journey/steering'
import type { SteerState } from '@/core/lib/academy/journey/steering'
import { STEERING_CARDS, STEERING_COPY } from '@/declarations/academy/steering'
import type { SteeringCard } from '@/declarations/academy/steering'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { STEERING_STYLES } from '@/declarations/ui/variants'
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

  return state.moves > 0 ? card.tally(state.moves) : STEERING_COPY.nobody
}

/**
 * One gesture of the admin tab
 * @param {Object} props - Component props
 * @param {SteeringCard} props.card - Gesture
 * @param {SteerState} props.state - Counts
 * @param {string} props.line - Who it concerns
 * @param {() => void} props.onPick - Asks to run it
 * @return {JSX.Element}
 */

const AdminCard = ({
  card,
  state,
  line,
  onPick,
}: {
  card: SteeringCard
  state: SteerState
  line: string
  onPick: () => void
}) => {
  const Glyph = ICONS[card.icon]

  return (
    <div className={STEERING_STYLES.card}>
      <Glyph className={STEERING_STYLES.glyph} aria-hidden="true" />
      <div className={STEERING_STYLES.body}>
        <span className={STEERING_STYLES.title}>{card.title}</span>
        <span className={STEERING_STYLES.lead}>{card.lead}</span>
        <span className={STEERING_STYLES.tally}>{line}</span>
        {state.waits > 0 && (
          <span className={STEERING_STYLES.waiting}>{STEERING_COPY.waits(state.waits)}</span>
        )}
      </div>
      <Button variant="secondary" disabled={!state.enabled} onClick={onPick}>
        {card.button}
      </Button>
    </div>
  )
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

  return (
    <Section title={STEERING_COPY.title} bare>
      <p className={STEERING_STYLES.hint}>{STEERING_COPY.lead}</p>
      <div className={STEERING_STYLES.list}>
        {STEERING_CARDS.map((card) => {
          const state = steerState(card.key, seats, promotion)

          return (
            <AdminCard
              key={card.key}
              card={card}
              state={state}
              line={tallyLine(card, state, promotion)}
              onPick={() => setPending(card)}
            />
          )
        })}
      </div>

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
    </Section>
  )
}
