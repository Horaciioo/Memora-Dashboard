'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { createPortal } from 'react-dom'

import { GolfPanorama } from '@/composites/play/golf/panorama/GolfPanorama'
import { GolfTournamentDeck } from '@/composites/play/golf/vote/GolfTournamentDeck'
import { PlayVoteDeck } from '@/composites/play/vote/PlayVoteDeck'
import { PlayVoteProgress } from '@/composites/play/vote/PlayVoteProgress'
import { PlayVoteTimer } from '@/composites/play/vote/PlayVoteTimer'
import {
  courseCards,
  MODE_HINTS,
  modeCards,
  roundCards,
} from '@/composites/play/golf/vote/voteCards'
import type { PlayVoteInput } from '@/composites/play/vote/usePlayVote'
import { usePlayVote } from '@/composites/play/vote/usePlayVote'
import { golfVoteSteps, winningCard } from '@/core/lib/play/golf'
import type { GolfGameSettings, GolfVoteState } from '@/core/lib/play/golf'
import { fillPlayMessage } from '@/declarations/play/copy'
import { GOLF_SETUP_COPY } from '@/declarations/play/golf/copy'
import { GOLF_COURSES, GOLF_RANDOM_COURSE } from '@/declarations/play/golf/courses'
import { GOLF_VOTE_COPY, GolfVoteSteps } from '@/declarations/play/golf/vote'
import { GOLF_VOTE } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'
import { GolfModes } from '@/utils/constants/games/golf'
import type { GolfModeName } from '@/utils/constants/games/play'

// Three loaded only while the vote is open
const GolfCourseShots = dynamic(() => import('@/composites/play/golf/panorama/GolfCourseShots'), {
  ssr: false,
})

// Thumbnails drawn once per page visit
const SHOTS = new Map<string, string>()

export interface GolfVoteProps {
  // Game id, seeds the tournament deck
  sessionId: string
  vote: GolfVoteState
  settings: GolfGameSettings
  // Server ms at the page render
  serverTime: number
  viewerId: string
  hostId: string
  // Players of the table by account
  faces: Record<string, { name: string; avatarUrl: string | null }>
  isSaving: boolean
  // Sends one action to the vote route
  onSend: PlayVoteInput['onSend']
}

/**
 * Full screen vote of the lobby: the format, the tournament length, then the course over a map from above.
 * Every player picks within the time, the card most picked wins, the host may close a step early
 * @param {GolfVoteProps} props - Vote and gestures
 * @return {JSX.Element | null}
 */

export const GolfVote = ({
  sessionId,
  vote,
  settings,
  serverTime,
  viewerId,
  hostId,
  faces,
  isSaving,
  onSend,
}: GolfVoteProps) => {
  const isHost = viewerId === hostId
  const { picks, leader, pick, expire, validate, back } = usePlayVote({
    vote,
    winner: (picked) => winningCard(vote.step, picked, hostId, settings),
    viewerId,
    isHost,
    isSeated: viewerId in faces,
    onSend,
  })
  const [shots, setShots] = useState(() => new Map(SHOTS))
  const { step } = vote
  const missing = GOLF_COURSES.keys.filter((key) => !shots.has(key))
  const voters = Object.entries(picks).flatMap(([id, key]) =>
    faces[id] ? [{ id, key, ...faces[id] }] : []
  )
  const maps = Number(vote.chosen.rounds ?? settings.maps)

  // Words and cards of the step on screen
  const screens = {
    [GolfVoteSteps.Mode]: () => ({
      title: GOLF_VOTE_COPY.modeTitle,
      lead: GOLF_VOTE_COPY.modeLead,
      hint: MODE_HINTS[leader as GolfModeName],
      cards: modeCards(),
    }),
    [GolfVoteSteps.Rounds]: () => ({
      title: GOLF_VOTE_COPY.roundsTitle,
      lead: GOLF_VOTE_COPY.roundsLead,
      hint: fillPlayMessage(GOLF_VOTE_COPY.roundsHint, { count: Number(leader) || maps }),
      cards: roundCards(),
    }),
    [GolfVoteSteps.Course]: () => ({
      title: GOLF_VOTE_COPY.courseTitle,
      lead:
        vote.chosen.mode === GolfModes.Tournament
          ? GOLF_VOTE_COPY.courseLeadTournament
          : GOLF_VOTE_COPY.courseLead,
      hint:
        leader === GOLF_RANDOM_COURSE
          ? GOLF_SETUP_COPY.randomHint
          : GOLF_COURSES.get(leader).tagline,
      cards: courseCards(shots),
    }),
  }
  // Only the step on screen is built, the leader belongs to its cards
  const screen = screens[step]()
  const isDealing = Boolean(vote.dealtAt && settings.plan?.length)

  return createPortal(
    <div
      className={GOLF_VOTE.root}
      role="dialog"
      aria-label={isDealing ? GOLF_VOTE_COPY.deckTitle : screen.title}
    >
      <GolfPanorama
        course={
          !isDealing && step === GolfVoteSteps.Course && leader !== GOLF_RANDOM_COURSE
            ? leader
            : undefined
        }
      />
      {isDealing ? (
        <div className={GOLF_VOTE.stage}>
          <div className={GOLF_VOTE.head}>
            <h2 className={GOLF_VOTE.title}>{GOLF_VOTE_COPY.deckTitle}</h2>
            <p className={GOLF_VOTE.lead}>{GOLF_VOTE_COPY.deckLead}</p>
          </div>
          <GolfTournamentDeck
            plan={settings.plan ?? []}
            dealtAt={vote.dealtAt ?? 0}
            endsAt={vote.endsAt}
            serverTime={serverTime}
            seed={sessionId}
            shots={shots}
            onDone={close}
          />
        </div>
      ) : (
        <div className={GOLF_VOTE.stage}>
          <PlayVoteProgress steps={golfVoteSteps(vote.chosen.mode)} step={step} />
          <div key={`head-${step}`} className={GOLF_VOTE.head}>
            <h2 className={GOLF_VOTE.title}>{screen.title}</h2>
            <p className={GOLF_VOTE.lead}>{screen.lead}</p>
          </div>
          <PlayVoteDeck
            key={step}
            cards={screen.cards}
            value={leader}
            voters={voters}
            isCourse={step === GolfVoteSteps.Course}
            onPick={pick}
          />
          <p key={`hint-${leader}`} className={cn(GOLF_VOTE.hint, 'golf-vote-title')}>
            {screen.hint}
          </p>
          <div className={GOLF_VOTE.actions}>
            {isHost && (
              <button type="button" className={GOLF_VOTE.button} onClick={back} disabled={isSaving}>
                {GOLF_VOTE_COPY.back}
              </button>
            )}
            <PlayVoteTimer
              key={step}
              endsAt={vote.endsAt}
              serverTime={serverTime}
              onExpire={expire}
            />
            {isHost && (
              <button
                type="button"
                className={cn(GOLF_VOTE.button, GOLF_VOTE.buttonMain)}
                onClick={validate}
                disabled={isSaving}
              >
                {GOLF_VOTE_COPY.confirm}
              </button>
            )}
          </div>
        </div>
      )}
      <GolfCourseShots
        missing={missing}
        onShot={(course, url) => {
          SHOTS.set(course, url)
          setShots(new Map(SHOTS))
        }}
      />
    </div>,
    document.body
  )
}
