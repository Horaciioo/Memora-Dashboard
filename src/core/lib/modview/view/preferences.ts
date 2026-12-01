import { sanitizeActions } from '@/core/lib/modview/actions'
import { sanitizeChatButtons } from '@/core/lib/modview/chatButtons'
import { sanitizeBadwords, sanitizeWords } from '@/core/lib/modview/moderation/personal'
import { sanitizeLastReasons, sanitizeReasons } from '@/core/lib/modview/moderation/reasons'
import { MODVIEW_PREFERENCES } from '@/declarations/modview/settings/preferences'
import type { PreferenceDefinition } from '@/declarations/modview/settings/preferences'
import type { ModPreferences } from '@/types/live/preferences'

/**
 * Defaults of every preference
 * @type {ModPreferences}
 */

export const MODVIEW_DEFAULTS = Object.fromEntries(
  Object.entries(MODVIEW_PREFERENCES).map(([name, rule]) => [name, rule.default])
) as unknown as ModPreferences

// Known pages once each, the missing ones back at the end
const readOrder = (value: unknown, known: readonly string[]): string[] | undefined => {
  if (!Array.isArray(value)) return undefined
  const kept = value.filter((entry, at) => known.includes(entry) && value.indexOf(entry) === at)

  return [...kept, ...known.filter((entry) => !kept.includes(entry))]
}

// Value the rule accepts, cleaned, undefined when refused
const readValue = (rule: PreferenceDefinition, value: unknown): unknown => {
  if (rule.kind === 'toggle') return typeof value === 'boolean' ? value : undefined
  if (rule.kind === 'actions') return sanitizeActions(value) ?? undefined
  if (rule.kind === 'words') return sanitizeWords(value, rule.max) ?? undefined
  if (rule.kind === 'chatButtons') return sanitizeChatButtons(value) ?? undefined
  if (rule.kind === 'reasons') return sanitizeReasons(value) ?? undefined
  if (rule.kind === 'lastReasons') return sanitizeLastReasons(value) ?? undefined
  if (rule.kind === 'order') return readOrder(value, rule.default)
  if (rule.kind === 'badwords') return sanitizeBadwords(value, rule.max) ?? undefined

  return typeof value === 'string' && rule.options.includes(value) ? value : undefined
}

/**
 * Keep what the registry accepts
 * @param {unknown} raw - Untrusted values
 * @return {Partial<ModPreferences>} - Valid values
 */

export const sanitizePreferences = (raw: unknown): Partial<ModPreferences> => {
  if (!raw || typeof raw !== 'object') return {}
  const source = raw as Record<string, unknown>

  return Object.fromEntries(
    Object.entries(MODVIEW_PREFERENCES)
      .map(([name, rule]) => [name, readValue(rule, source[name])] as const)
      .filter(([, value]) => value !== undefined)
  ) as Partial<ModPreferences>
}

/**
 * Sort a patch by the row that keeps it
 * @param {Partial<ModPreferences>} patch - Valid values
 * @param {boolean} hasChannel - Live channel known
 * @return {Object} - Account and current values
 */

export const splitByHome = (patch: Partial<ModPreferences>, hasChannel: boolean) => {
  const account: Record<string, unknown> = {}
  const current: Record<string, unknown> = {}

  for (const [name, value] of Object.entries(patch)) {
    const rule: PreferenceDefinition = MODVIEW_PREFERENCES[name as keyof ModPreferences]
    const home = 'home' in rule ? rule.home : null
    // Channel values need a channel
    if (home === 'channel' && !hasChannel) continue
    const target = home === 'account' ? account : current
    target[name] = value
  }

  return {
    account: account as Partial<ModPreferences>,
    current: current as Partial<ModPreferences>,
  }
}

/**
 * Stack the layers
 * @param {Partial<ModPreferences>[]} layers - Lowest first
 * @return {ModPreferences} - Applied values
 */

export const applyPreferences = (...layers: Partial<ModPreferences>[]): ModPreferences =>
  Object.assign({}, MODVIEW_DEFAULTS, ...layers) as ModPreferences
