import { MODVIEW_ACTION_LIMITS } from '@/declarations/modview/actions/actions'
import { REASON_KINDS, REASON_LIMITS } from '@/declarations/modview/actions/reasons'
import type {
  ModLastReasons,
  ModReasonChoice,
  ModReasonKind,
  ModSavedReason,
} from '@/types/live/modview'
import type { SanctionOffenseCard } from '@/types/live/sanctions'

// Safe key of a reason
const ID_PATTERN = /^[\w-]+$/

const readText = (value: unknown, max: number): string =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

/**
 * Whether an action kind takes a saved reason
 * @param {unknown} value - Candidate kind
 * @return {boolean} - Known reason kind
 */

export const isReasonKind = (value: unknown): value is ModReasonKind =>
  REASON_KINDS.some((kind) => kind === value)

// One untrusted entry
const readReason = (raw: unknown): ModSavedReason | null => {
  if (!raw || typeof raw !== 'object') return null
  const source = raw as Record<string, unknown>
  const { id, kind } = source
  const text = readText(source.text, MODVIEW_ACTION_LIMITS.maxReason)
  if (typeof id !== 'string' || id.length > REASON_LIMITS.maxId) return null
  if (!ID_PATTERN.test(id) || !isReasonKind(kind) || !text) return null

  return {
    id,
    kind,
    text,
    name: readText(source.name, REASON_LIMITS.maxName),
    isFavorite: source.isFavorite === true,
  }
}

/**
 * Keep the usable reasons, favorites capped
 * @param {unknown} raw - Untrusted list
 * @return {ModSavedReason[] | null} - Reasons or null
 */

export const sanitizeReasons = (raw: unknown): ModSavedReason[] | null => {
  if (!Array.isArray(raw)) return null
  const reasons = raw.map(readReason).filter((reason) => reason !== null)
  const unique = [...new Map(reasons.map((reason) => [reason.id, reason])).values()]
  let favorites = 0

  return unique.slice(0, REASON_LIMITS.maxTotal).map((reason) => {
    if (!reason.isFavorite) return reason
    favorites += 1

    return { ...reason, isFavorite: favorites <= REASON_LIMITS.maxFavorites }
  })
}

/**
 * Keep the last reason of each kind
 * @param {unknown} raw - Untrusted record
 * @return {ModLastReasons | null} - Record or null
 */

export const sanitizeLastReasons = (raw: unknown): ModLastReasons | null => {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const source = raw as Record<string, unknown>

  return Object.fromEntries(
    REASON_KINDS.map((kind) => [
      kind,
      readText(source[kind], MODVIEW_ACTION_LIMITS.maxReason),
    ]).filter(([, text]) => text)
  )
}

/**
 * Own reasons of one sanction
 * @param {ModSavedReason[]} reasons - Every saved reason
 * @param {ModReasonKind} kind - Sanction at hand
 * @return {ModReasonChoice[]} - Choices
 */

export const personalChoices = (
  reasons: ModSavedReason[],
  kind: ModReasonKind
): ModReasonChoice[] =>
  reasons
    .filter((reason) => reason.kind === kind && reason.text.trim())
    .map(({ id, name, text, isFavorite }) => ({
      id,
      source: 'personal',
      name: name.trim() || text.trim(),
      text: text.trim(),
      isFavorite,
    }))

/**
 * Reasons the creator panel carries
 * @param {SanctionOffenseCard[]} offenses - Panel tiles
 * @return {ModReasonChoice[]} - Choices, the offence name when it has no example
 */

export const panelChoices = (offenses: SanctionOffenseCard[]): ModReasonChoice[] =>
  offenses.map((offense) => ({
    id: `panel:${offense.id}`,
    source: 'panel',
    name: offense.name,
    text: readText(offense.warningExample, MODVIEW_ACTION_LIMITS.maxReason) || offense.name,
    isFavorite: false,
  }))
