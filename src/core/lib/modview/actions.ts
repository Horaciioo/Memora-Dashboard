import { formatDuration } from '@/core/lib/modview/chat/commands'
import {
  MODVIEW_ACTION_ICONS,
  MODVIEW_ACTION_KINDS,
  MODVIEW_ACTION_LIMITS,
  MODVIEW_ACTION_LOOKS,
  MODVIEW_LEGACY_LOOKS,
} from '@/declarations/modview/actions/actions'
import { isReasonKind } from '@/core/lib/modview/moderation/reasons'
import type { ModActionConfig, ModActionKind } from '@/types/live/actions'
import type { ModViewIntent } from '@/types/live/modview'
import { normaliseHex } from '@/utils/format/visual/colour'

// Safe key of an action
const ID_PATTERN = /^[\w-]+$/

/**
 * Line an action aims at
 * @typedef {Object} ActionTarget
 * @property {string} chatterId - Viewer
 * @property {string} [messageId] - Line
 */

export interface ActionTarget {
  chatterId: string
  messageId?: string
}

const isKind = (value: unknown): value is ModActionKind =>
  typeof value === 'string' && Object.hasOwn(MODVIEW_ACTION_KINDS, value)

// One untrusted entry
const readAction = (raw: unknown): ModActionConfig | null => {
  if (!raw || typeof raw !== 'object') return null
  const source = raw as Record<string, unknown>
  const { kind, id } = source
  if (!isKind(kind) || typeof id !== 'string') return null
  if (id.length > MODVIEW_ACTION_LIMITS.maxId || !ID_PATTERN.test(id)) return null

  // Only a timeout keeps a length
  const seconds = Number(source.seconds)
  const hasLength =
    Number.isInteger(seconds) && seconds >= 1 && seconds <= MODVIEW_ACTION_LIMITS.maxSeconds
  if (kind === 'timeout' && !hasLength) return null

  const reason =
    typeof source.reason === 'string'
      ? source.reason.trim().slice(0, MODVIEW_ACTION_LIMITS.maxReason)
      : ''
  const icon = typeof source.icon === 'string' ? source.icon : ''
  const saved = typeof source.look === 'string' ? source.look : ''
  const look = MODVIEW_ACTION_LOOKS.find((entry) => entry === saved) ?? MODVIEW_LEGACY_LOOKS[saved]

  return {
    id,
    kind,
    seconds: kind === 'timeout' ? seconds : null,
    reason: reason || null,
    icon: Object.hasOwn(MODVIEW_ACTION_ICONS, icon) ? icon : MODVIEW_ACTION_KINDS[kind].icon,
    look: look ?? 'icon',
    colour: typeof source.colour === 'string' ? normaliseHex(source.colour) : null,
    isOn: source.isOn !== false,
  }
}

/**
 * Keep the actions the registry accepts
 * @param {unknown} raw - Untrusted list
 * @return {ModActionConfig[] | null} - Clean list
 */

export const sanitizeActions = (raw: unknown): ModActionConfig[] | null => {
  if (!Array.isArray(raw)) return null
  const seen = new Set<string>()

  return raw
    .slice(0, MODVIEW_ACTION_LIMITS.maxTotal)
    .map(readAction)
    .filter((entry): entry is ModActionConfig => {
      if (!entry || seen.has(entry.id)) return false
      seen.add(entry.id)

      return true
    })
}

// Written length of a timeout
const actionLength = (action: ModActionConfig): string | null =>
  action.kind === 'timeout' && action.seconds ? formatDuration(action.seconds) : null

/**
 * Short text of an action
 * @param {ModActionConfig} action - Action
 * @return {string} - Text such as TO 10m
 */

export const actionLabel = (action: ModActionConfig): string => {
  const { short } = MODVIEW_ACTION_KINDS[action.kind]
  const length = actionLength(action)

  return length ? `${short} ${length}` : short
}

/**
 * Text button wears beside glyph
 * @param {ModActionConfig} action - Action
 * @return {string | null} - Length or full label
 */

export const actionFace = (action: ModActionConfig): string | null => {
  if (action.look === 'full') return actionLabel(action)

  return action.look === 'length' ? actionLength(action) : null
}

/**
 * Gesture of an action
 * @param {ModActionConfig} action - Action
 * @param {ActionTarget} target - Viewer & line
 * @param {boolean} [deleteMessage] - A warning also removes the line
 * @return {ModViewIntent | null} - Gesture
 */

export const actionIntent = (
  action: ModActionConfig,
  target: ActionTarget,
  deleteMessage = false
): ModViewIntent | null => {
  const { chatterId, messageId } = target
  const { reason } = action

  switch (action.kind) {
    case 'timeout':
      return { kind: 'timeout', chatterId, seconds: action.seconds ?? 0, reason }
    case 'purge':
      return {
        kind: 'timeout',
        chatterId,
        seconds: MODVIEW_ACTION_LIMITS.purgeSeconds,
        reason: null,
      }
    case 'ban':
      return { kind: 'ban', chatterId, reason }
    case 'unban':
      return { kind: 'unban', chatterId }
    case 'delete':
      return messageId ? { kind: 'delete', messageId, chatterId } : null
    case 'warn':
      return {
        kind: 'warn',
        chatterId,
        reason: reason ?? '-',
        ...(messageId ? { messageId } : {}),
        ...(messageId && deleteMessage ? { deleteMessage } : {}),
      }
  }
}

/**
 * Whether sanction opens the reason box
 * @param {ModActionConfig} action - Action
 * @return {boolean} - Always for timeout & ban
 */

export const asksReason = (action: ModActionConfig): boolean =>
  isReasonKind(action.kind) && (action.kind !== 'warn' || !action.reason)

/**
 * Whether warning needs its reason
 * @param {ModActionConfig} action - Action
 * @return {boolean} - True when none was filled in
 */

export const needsReason = (action: ModActionConfig): boolean =>
  action.kind === 'warn' && !action.reason

/**
 * Whether action asks before going out
 * @param {ModActionConfig} action - Action
 * @return {boolean} - True for ban or long timeout
 */

export const isHarsh = (action: ModActionConfig): boolean =>
  MODVIEW_ACTION_KINDS[action.kind].isHarsh ||
  (action.seconds ?? 0) > MODVIEW_ACTION_LIMITS.confirmAboveSeconds
