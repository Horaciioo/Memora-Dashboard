import 'server-only'

import type { Prisma } from '@prisma/client'

import { prisma } from '@/core/lib/db'
import { seatBoundsOf } from '@/core/lib/play/room/seats'
import { conflict } from '@/core/lib/errors'
import { isPresent } from '@/core/lib/play/room/session'
import type { LoadedSession } from '@/core/lib/play/room/session'
import { signalFailed, signalPlay, signalStarted, signalVote } from '@/core/lib/play/visuals/signal'
import { clearDeadline, scheduleDeadline } from '@/core/lib/play/room/timers'
import { voteAt, voteOf, voteRulesOf } from '@/core/lib/play/room/vote'
import type { PlayVoteRules, PlayVoteState } from '@/core/lib/play/room/vote'
import { PLAY_ERRORS } from '@/declarations/play'
import { GolfVoteActions } from '@/declarations/play/golf/vote'
import type { GolfVoteAction } from '@/declarations/play/golf/vote'
import { startSession } from '@/core/services/play/GameService'
import {
  engineOf,
  lockSession,
  requireHost,
  requireSeat,
} from '@/core/services/play/room/PlaySessionService'
import { PlayStatuses } from '@/utils/constants/games/play'

// Clock slack between screen & server
const CLOCK_SLACK_MS = 1000

/**
 * Settings vote written or removed
 * @param {Prisma.JsonValue} settings - Stored settings
 * @param {PlayVoteState | null} vote - Vote
 * @return {Prisma.InputJsonObject} - Settings to store
 */

const withVote = (settings: Prisma.JsonValue, vote: PlayVoteState | null) => {
  const next = { ...(settings as Record<string, unknown>) }
  if (vote) next.vote = vote
  else delete next.vote

  return next as Prisma.InputJsonObject
}

/**
 * What a vote action works on
 * @typedef {Object} VoteContext
 */

interface VoteContext {
  tx: Prisma.TransactionClient
  session: LoadedSession
  accountId: string
  vote: PlayVoteState | null
  rules: PlayVoteRules
  raw: Record<string, unknown>
  // Server clock closes the step
  isSystem: boolean
}

// Settings stored back
type VoteOutcome = { isStarting: boolean; pushed?: PlayVoteState; isNoop?: boolean }

const NOOP: VoteOutcome = { isStarting: false, isNoop: true }

/**
 * Store a vote or its end
 * @param {VoteContext} context - Game
 * @param {Prisma.InputJsonObject} settings - Settings to store
 * @return {Promise<void>} - Saved
 */

const store = async ({ tx, session }: VoteContext, settings: Prisma.InputJsonObject) => {
  await tx.playSession.update({ where: { id: session.id }, data: { settings } })
}

/**
 * Host opens lobby vote
 * @param {VoteContext} context - Game
 * @return {Promise<VoteOutcome>} - Outcome
 */

const open = async (context: VoteContext): Promise<VoteOutcome> => {
  const { session, vote, accountId, rules } = context
  requireHost(session, accountId)
  if (session.status !== PlayStatuses.Lobby) throw conflict(PLAY_ERRORS.notInLobby)
  if (session.seats.filter(isPresent).length < seatBoundsOf(session.game, session.settings).min) {
    throw conflict(PLAY_ERRORS.tooFewPlayers)
  }
  const seated = session.seats.filter(isPresent).length
  const first = rules.steps({}, seated)[0]
  if (!vote && first) await store(context, withVote(session.settings, voteAt(first, Date.now())))

  return vote || !first ? NOOP : { isStarting: false }
}

/**
 * Seated player picks card on screen
 * @param {VoteContext} context - Game
 * @return {Promise<VoteOutcome>} - Outcome
 */

const pick = async (context: VoteContext): Promise<VoteOutcome> => {
  const { session, vote, accountId, raw, rules } = context
  requireSeat(session, accountId)
  if (!vote) throw conflict(PLAY_ERRORS.noVote)
  // Pick of closed step
  if (vote.dealtAt || (raw.step !== undefined && raw.step !== vote.step)) return NOOP
  if (!rules.options(vote.step).includes(String(raw.key))) {
    throw conflict(PLAY_ERRORS.invalidSettings)
  }
  const picks = { ...vote.picks, [accountId]: String(raw.key) }
  const pushed = { ...vote, picks }
  await store(context, withVote(session.settings, pushed))

  return { isStarting: false, pushed }
}

/**
 * Close step any time or clock
 * @param {VoteContext} context - Game
 * @return {Promise<VoteOutcome>} - Outcome
 */

const close = async (context: VoteContext): Promise<VoteOutcome> => {
  const { session, vote, accountId, raw, rules, isSystem } = context
  if (!isSystem) requireSeat(session, accountId)
  const isStale = !vote || raw.step !== vote.step
  const isOver = vote && Date.now() >= vote.endsAt - CLOCK_SLACK_MS
  if (isStale || !(isSystem || session.hostId === accountId || isOver)) {
    return NOOP
  }

  // Draw over stores dealt settings
  if (vote.dealtAt) {
    await store(context, withVote(session.settings, null))

    return { isStarting: true }
  }

  const present = new Set(session.seats.filter(isPresent).map((seat) => seat.accountId))
  const picks = Object.fromEntries(
    Object.entries(vote.picks).filter(([voter]) => present.has(voter))
  )
  const chosen = {
    ...vote.chosen,
    [vote.step]: rules.winner(vote.step, picks, session.hostId, session.settings),
  }
  const steps = rules.steps(chosen, present.size)
  // First step still unanswered
  const next = steps.find((step) => !(step in chosen))
  if (next) {
    await store(context, withVote(session.settings, voteAt(next, Date.now(), chosen)))

    return { isStarting: false }
  }

  // Last step winners become rules
  const asked = rules.settings(chosen, session.settings, present.size)
  const settled = engineOf(session.game).readSettings(asked, session.settings)
  const dealt = rules.deal?.(settled as Prisma.JsonValue)
  if (dealt) {
    const now = Date.now()
    await store(
      context,
      withVote(dealt.settings as Prisma.JsonValue, {
        ...vote,
        picks,
        chosen,
        endsAt: now + dealt.ms,
        dealtAt: now,
      })
    )

    return { isStarting: false }
  }
  await store(context, withVote(settled as Prisma.JsonValue, null))

  return { isStarting: true }
}

/**
 * Host drops the vote
 * @param {VoteContext} context - Game
 * @return {Promise<VoteOutcome>} - Outcome
 */

const cancel = async (context: VoteContext): Promise<VoteOutcome> => {
  requireHost(context.session, context.accountId)
  if (context.vote) await store(context, withVote(context.session.settings, null))

  return { isStarting: false }
}

// Handler of each action
const ACTIONS: Record<GolfVoteAction, (context: VoteContext) => Promise<VoteOutcome>> = {
  [GolfVoteActions.Open]: open,
  [GolfVoteActions.Pick]: pick,
  [GolfVoteActions.Close]: close,
  [GolfVoteActions.Cancel]: cancel,
}

/**
 * Run server clock on step
 * @param {string} sessionId - Game
 * @return {Promise<void>} - Clock set
 */

const armVote = async (sessionId: string): Promise<void> => {
  const row = await prisma.playSession.findUnique({
    where: { id: sessionId },
    select: { settings: true },
  })
  const vote = row ? voteOf(row.settings) : null
  if (!vote) return clearDeadline(sessionId)

  // Slack lets players clocks close first
  scheduleDeadline(sessionId, new Date(vote.endsAt + CLOCK_SLACK_MS), () =>
    runVote(sessionId, null, { action: GolfVoteActions.Close, step: vote.step })
  )
}

/**
 * Play one action of the vote
 * @param {string} sessionId - Game
 * @param {string | null} accountId - Player
 * @param {Record<string, unknown>} raw - Body with action
 * @return {Promise<void>} - Done
 */

const runVote = async (
  sessionId: string,
  accountId: string | null,
  raw: Record<string, unknown>
): Promise<void> => {
  const action = ACTIONS[raw.action as GolfVoteAction]
  if (!action) throw conflict(PLAY_ERRORS.unknownAction)

  const { outcome, hostId } = await prisma.$transaction(async (tx) => {
    const session = await lockSession(tx, sessionId)
    if (session.status !== PlayStatuses.Lobby) throw conflict(PLAY_ERRORS.notInLobby)
    const rules = voteRulesOf(session.game)
    if (!rules) throw conflict(PLAY_ERRORS.noVote)

    return {
      outcome: await action({
        tx,
        session,
        accountId: accountId ?? session.hostId,
        raw,
        rules,
        vote: voteOf(session.settings),
        isSystem: accountId === null,
      }),
      hostId: session.hostId,
    }
  })
  if (outcome.isNoop) return
  // Loading screen before table builds
  if (outcome.isStarting) await signalStarted(sessionId)
  if (outcome.pushed) await signalVote(sessionId, outcome.pushed)
  else await signalPlay(sessionId)
  // Pick leaves clock as it is
  if (raw.action !== GolfVoteActions.Pick) await armVote(sessionId)
  if (!outcome.isStarting) return

  // Refused start gives lobby back
  try {
    await startSession(sessionId, hostId)
  } catch (error) {
    await signalFailed(sessionId)
    await signalPlay(sessionId)
    throw error
  }
}

/**
 * Play one launch vote action
 * @param {string} sessionId - Game
 * @param {string} accountId - Player
 * @param {Record<string, unknown>} raw - Body with action
 * @return {Promise<void>} - Done
 */

export const voteInLobby = (
  sessionId: string,
  accountId: string,
  raw: Record<string, unknown>
): Promise<void> => runVote(sessionId, accountId, raw)
