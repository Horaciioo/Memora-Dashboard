import type { IconName } from '@/declarations/ui/glyphs/icons'
import { THEME, tw, type TokenRef } from '@/utils/format/visual/theme'
import type { Tone } from '@/declarations/ui/theme/shared'

/**
 * Tone class set
 * @typedef {Object} ToneStyles
 * @property {string} text - Foreground colour
 * @property {string} soft - Tinted background
 * @property {string} solid - Full colour background
 * @property {string} border - Border colour
 * @property {string} dot - Status dot background
 */

export interface ToneStyles {
  text: string
  soft: string
  solid: string
  border: string
  dot: string
}

/**
 * Draw one tone from the theme format
 * @param {Object} parts - Tone tokens
 * @param {TokenRef} parts.fill - Full colour
 * @param {TokenRef} parts.soft - Tinted background
 * @param {TokenRef} [parts.text] - Foreground
 * @param {TokenRef} [parts.border] - Border
 * @param {TokenRef} [parts.dot] - Status dot
 * @return {ToneStyles} - Class set
 */

const drawTone = ({
  fill,
  soft,
  text = fill,
  border = fill,
  dot = fill,
}: {
  fill: TokenRef
  soft: TokenRef
  text?: TokenRef
  border?: TokenRef
  dot?: TokenRef
}): ToneStyles => ({
  text: tw('text', text),
  soft: tw('bg', soft),
  solid: tw('bg', fill),
  border: tw('border', border),
  dot: tw('bg', dot),
})

/**
 * Classes per tone
 * @type {Record<Tone, ToneStyles>}
 */

export const TONES: Record<Tone, ToneStyles> = {
  brand: drawTone({
    fill: THEME.colour.brand,
    soft: THEME.colour.brandSoft,
    text: THEME.colour.inkAccent,
    border: THEME.colour.brandEdge,
  }),
  success: drawTone({ fill: THEME.colour.success, soft: THEME.colour.successSoft }),
  caution: drawTone({ fill: THEME.colour.caution, soft: THEME.colour.cautionSoft }),
  warning: drawTone({ fill: THEME.colour.warning, soft: THEME.colour.warningSoft }),
  danger: drawTone({ fill: THEME.colour.danger, soft: THEME.colour.dangerSoft }),
  info: drawTone({ fill: THEME.colour.info, soft: THEME.colour.infoSoft }),
  neutral: drawTone({
    fill: THEME.colour.neutral,
    soft: THEME.colour.neutralSoft,
    text: THEME.colour.inkSubtle,
    border: THEME.colour.borderStrong,
  }),
  authorityAdmin: drawTone({
    fill: THEME.colour.authorityAdmin,
    soft: THEME.colour.authorityAdminSoft,
  }),
  authorityLead: drawTone({
    fill: THEME.colour.authorityLead,
    soft: THEME.colour.authorityLeadSoft,
  }),
}

/**
 * Icon per tone
 * @type {Record<Tone, IconName>}
 */

export const TONE_ICON: Record<Tone, IconName> = {
  brand: 'spark',
  success: 'success',
  caution: 'warning',
  warning: 'warning',
  danger: 'failure',
  info: 'info',
  neutral: 'help',
  authorityAdmin: 'shield',
  authorityLead: 'shield',
}

/**
 * Border color per notification tone
 * @type {Record<Tone, string>}
 */

export const TONE_BORDER: Record<Tone, string> = {
  brand: TONES.brand.border,
  success: TONES.success.border,
  caution: TONES.caution.border,
  warning: TONES.warning.border,
  danger: TONES.danger.border,
  info: TONES.info.border,
  neutral: TONES.neutral.border,
  authorityAdmin: TONES.authorityAdmin.border,
  authorityLead: TONES.authorityLead.border,
}

/**
 * Resolve a stored accent to a tone
 * @param {string | null | undefined} accent - Stored accent key
 * @param {Tone} [fallback] - Tone used when unknown
 * @return {Tone} - Tone key
 */

export const toTone = (accent: string | null | undefined, fallback: Tone = 'neutral'): Tone =>
  accent !== null && accent !== undefined && accent in TONES ? (accent as Tone) : fallback

/**
 * Token drawing each tone
 * @type {Record<Tone, string>}
 */

export const TONE_VARS: Record<Tone, string> = {
  brand: THEME.colour.brand,
  success: THEME.colour.success,
  caution: THEME.colour.caution,
  warning: THEME.colour.warning,
  danger: THEME.colour.danger,
  info: THEME.colour.info,
  neutral: THEME.colour.neutral,
  authorityAdmin: THEME.colour.authorityAdmin,
  authorityLead: THEME.colour.authorityLead,
}
