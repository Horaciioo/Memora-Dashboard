import type { CSSProperties } from 'react'
import { COLOUR_SETTINGS } from '@/declarations/configurations/settings'
import { isHexColour, visionSafe } from '@/utils/format/visual/colour'
import type { Tone } from '@/declarations/ui/theme/shared'
import { TONE_VARS, toTone, TONES } from '@/declarations/ui/theme/tones'
import type { ToneStyles } from '@/declarations/ui/theme/tones'

/**
 * Classes reading the accent custom property
 * @type {Record<string, string>}
 */

export const ACCENT_STYLES = {
  text: 'accent-text',
  soft: 'accent-tint',
  solid: 'accent-solid',
  border: 'accent-border',
  dot: 'accent-dot',
} as const

/**
 * Resolve a stored accent to a drawable colour
 * @param {string | null | undefined} accent - Stored accent
 * @param {Tone} [fallback] - Tone used when no colour is stored
 * @return {string} - CSS colour
 */

export const accentColour = (
  accent: string | null | undefined,
  fallback: Tone = 'neutral'
): string =>
  isHexColour(accent) ? visionSafe(accent as string) : TONE_VARS[toTone(accent, fallback)]

/**
 * Carry an accent down to the classes drawing it
 * @param {string | null | undefined} accent - Stored accent
 * @param {Tone} [fallback] - Tone used when no colour is stored
 * @return {CSSProperties} - Custom properties
 */

export const accentVars = (
  accent: string | null | undefined,
  fallback: Tone = 'neutral'
): CSSProperties => ({ '--accent': accentColour(accent, fallback) }) as CSSProperties

/**
 * Class set and custom property drawing one stored accent
 * @typedef {Object} AccentPaint
 * @property {string} text - Foreground class
 * @property {string} soft - Tinted background class
 * @property {string} border - Border class
 * @property {string} dot - Status dot class
 * @property {CSSProperties} [style] - Custom property
 */

export interface AccentPaint extends ToneStyles {
  style?: CSSProperties
}

/**
 * Paint a stored accent
 * @param {string | null | undefined} accent - Stored accent
 * @param {Tone} [fallback] - Tone used when no colour is stored
 * @return {AccentPaint} - Classes and custom property
 */

export const accentPaint = (
  accent: string | null | undefined,
  fallback: Tone = 'neutral'
): AccentPaint =>
  isHexColour(accent)
    ? { ...ACCENT_STYLES, style: accentVars(accent, fallback) }
    : TONES[toTone(accent, fallback)]

/**
 * Colour a brand new row starts on
 * @type {string}
 */

export const DEFAULT_ACCENT = COLOUR_SETTINGS.defaultAccent
