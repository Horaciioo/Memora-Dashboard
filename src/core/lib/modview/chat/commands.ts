import type { SanctionMeasureView, SanctionRungView } from '@/types/live/sanctions'
import type { Chatter } from '@/types/live/chat'
import type { ModViewIntent } from '@/types/live/modview'
import { findChatCommand, isVoteCommand } from '@/declarations/modview/actions/commands'
import type { VoteCommandName } from '@/declarations/modview/actions/commands'
import { MODVIEW_DEFAULTS } from '@/declarations/modview/registries'
import { SanctionKinds } from '@/utils/constants/live/moderation'
import { DAY_SECONDS, HOUR_SECONDS, WEEK_SECONDS } from '@/utils/constants/time'

// Seconds per duration unit
const UNITS: Record<string, number> = {
  s: 1,
  m: 60,
  h: HOUR_SECONDS,
  d: DAY_SECONDS,
  w: WEEK_SECONDS,
}

// Largest unit first
const UNITS_DESC = Object.entries(UNITS).sort(([, a], [, b]) => b - a)

/**
 * Read a Twitch duration
 * @param {string} raw - Duration as typed
 * @return {number | null} - Seconds
 */

export const parseDuration = (raw: string): number | null => {
  const match = /^(\d+)([smhdw]?)$/i.exec(raw.trim())
  if (!match) return null

  const amount = Number(match[1])
  const unit = UNITS[(match[2] || 's').toLowerCase()] ?? 1
  const seconds = amount * unit

  return seconds > 0 ? seconds : null
}

/**
 * Write seconds the short way Twitch reads them
 * @param {number} seconds - Duration
 * @return {string} - Duration
 */

export const formatDuration = (seconds: number): string => {
  const fit = UNITS_DESC.find(([, size]) => seconds % size === 0)
  if (!fit) return `${seconds}s`

  return `${seconds / fit[1]}${fit[0]}`
}

/**
 * What the chat input turned out to be
 * @typedef {Object} ChatCommandResult
 */

export type ChatCommandResult =
  | { kind: 'say'; text: string }
  | { kind: 'intent'; intent: ModViewIntent; target: Chatter | null }
  | { kind: 'open'; target: Chatter }
  | { kind: 'vote'; command: VoteCommandName }
  | { kind: 'error'; reason: 'unknownCommand' | 'unknownUser' | 'badDuration' | 'missingUser' }

/**
 * Read a chat line
 * @param {string} text - Line typed
 * @param {(name: string) => Chatter | null} findChatter - Viewer lookup by login or name
 * @return {ChatCommandResult} - Message
 */

export const parseChatCommand = (
  text: string,
  findChatter: (name: string) => Chatter | null
): ChatCommandResult => {
  const line = text.trim()
  if (!line.startsWith('/')) return { kind: 'say', text: line }

  // Command
  const [head = '', ...args] = line.slice(1).split(/\s+/)
  const option = findChatCommand(head)
  if (!option) return { kind: 'error', reason: 'unknownCommand' }

  // Votes read nothing after the word
  if (isVoteCommand(option.name)) return { kind: 'vote', command: option.name }

  // Channel modes aim at nobody
  if (option.probe?.kind === 'mode') {
    const { mode, enabled } = option.probe
    if (mode !== 'slow' || !enabled) return { kind: 'intent', target: null, intent: option.probe }

    const seconds = args[0] ? Number(args[0]) : MODVIEW_DEFAULTS.slowMode
    if (!Number.isInteger(seconds) || seconds < 1) return { kind: 'error', reason: 'badDuration' }

    return { kind: 'intent', target: null, intent: { ...option.probe, seconds } }
  }

  const [user = '', ...rest] = args
  if (!user) return { kind: 'error', reason: 'missingUser' }

  const target = findChatter(user.replace(/^@/, ''))
  if (!target) return { kind: 'error', reason: 'unknownUser' }

  // The folder opens here, nothing goes to the chat
  if (!option.probe) return { kind: 'open', target }

  if (option.name === 'timeout') {
    const [duration = '', ...words] = rest
    const seconds = parseDuration(duration)
    if (seconds === null) return { kind: 'error', reason: 'badDuration' }

    return {
      kind: 'intent',
      target,
      intent: { kind: 'timeout', chatterId: target.id, seconds, reason: words.join(' ') || null },
    }
  }

  const reason = rest.join(' ')
  if (option.name === 'ban') {
    return {
      kind: 'intent',
      target,
      intent: { kind: 'ban', chatterId: target.id, reason: reason || null },
    }
  }
  if (option.name === 'warn') {
    return { kind: 'intent', target, intent: { kind: 'warn', chatterId: target.id, reason } }
  }

  return { kind: 'intent', target, intent: { kind: 'unban', chatterId: target.id } }
}

// Measures that read as a chat command
const COMMAND_KINDS: string[] = [SanctionKinds.Ban, SanctionKinds.Timeout, SanctionKinds.Warn]

/**
 * Heaviest measure of a rung a command can carry
 * @param {SanctionRungView} rung - Panel rung
 * @return {SanctionMeasureView | null} - Measure
 */

export const commandMeasure = (rung: SanctionRungView): SanctionMeasureView | null =>
  [...rung.measures]
    .filter((measure) => COMMAND_KINDS.includes(measure.kind))
    .sort((left, right) => right.weight - left.weight)[0] ?? null

/**
 * Write the command a rung stands for
 * @param {SanctionRungView} rung - Panel rung
 * @param {string} login - Viewer login
 * @param {string} reason - Offence name kept as reason
 * @return {string | null} - Command
 */

export const writeRungCommand = (
  rung: SanctionRungView,
  login: string,
  reason: string
): string | null => {
  const measure = commandMeasure(rung)
  if (!measure) return null

  if (measure.kind === SanctionKinds.Warn) return `/warn ${login} ${reason}`
  if (measure.kind === SanctionKinds.Ban || measure.permanent) return `/ban ${login} ${reason}`

  return `/timeout ${login} ${formatDuration((measure.durationMinutes ?? 1) * 60)} ${reason}`
}

/**
 * Rungs already applied
 * @typedef {Record<string, Record<string, number[]>>} PanelMemory
 */

export type PanelMemory = Record<string, Record<string, number[]>>

/**
 * Remember a rung applied to a viewer
 * @param {PanelMemory} memory - Current memory
 * @param {string} chatterId - Viewer
 * @param {string} offenseId - Offence
 * @param {number} rung - Rung index
 * @return {PanelMemory} - New memory
 */

export const rememberRung = (
  memory: PanelMemory,
  chatterId: string,
  offenseId: string,
  rung: number
): PanelMemory => {
  const viewer = memory[chatterId] ?? {}
  const applied = viewer[offenseId] ?? []
  if (applied.includes(rung)) return memory

  return { ...memory, [chatterId]: { ...viewer, [offenseId]: [...applied, rung] } }
}

/**
 * Forget a rung Twitch refused
 * @param {PanelMemory} memory - Rungs applied
 * @param {string} chatterId - Viewer
 * @param {string} offenseId - Offence
 * @param {number} rung - Rung refused
 * @return {PanelMemory} - Memory
 */

export const forgetRung = (
  memory: PanelMemory,
  chatterId: string,
  offenseId: string,
  rung: number
): PanelMemory => {
  const viewer = memory[chatterId] ?? {}
  const applied = viewer[offenseId] ?? []
  if (!applied.includes(rung)) return memory

  return { ...memory, [chatterId]: { ...viewer, [offenseId]: applied.filter((n) => n !== rung) } }
}

/**
 * Rung that comes next for a viewer on one offence
 * @param {number[]} applied - Rungs already applied
 * @param {number} count - Rungs of the ladder
 * @return {number | null} - Next rung
 */

export const nextRung = (applied: number[], count: number): number | null => {
  if (count === 0) return null
  if (applied.length === 0) return 0

  return Math.min(Math.max(...applied) + 1, count - 1)
}

/**
 * Third rung of a ladder
 * @param {number} count - Rungs of the ladder
 * @return {number | null} - Rung
 */

export const thirdRung = (count: number): number | null =>
  count === 0 ? null : Math.min(2, count - 1)
