import type { Tone } from '@/declarations/ui/theme/shared'

/**
 * Rating scale styles
 * @type {Record<string, string>}
 */

export const SCALE_INPUT = {
  wrap: 'flex flex-col gap-1.5',
  track: 'flex w-full items-center justify-between gap-1',
  step: 'size-7 shrink-0 rounded-full border transition-[background-color,border-color,scale,translate,box-shadow] duration-[var(--motion-duration-base)] disabled:cursor-not-allowed disabled:opacity-60',
  stepIdle: 'border-[var(--color-field-border)] bg-[var(--color-field)]',
  stepFilled: 'border-[var(--color-brand-300)] bg-[var(--color-brand-soft)]',
  stepActive:
    'scale-110 border-[var(--color-brand-600)] bg-[var(--color-brand-600)] shadow-[var(--shadow-sm)]',
  endpoints: 'flex items-center justify-between text-xs text-[var(--color-ink-subtle)]',
  endpoint: 'truncate',
  // Bare figures
  numerals: 'flex w-full items-end justify-between px-1',
  numeral:
    'text-4xl leading-none font-bold tabular-nums transition-[opacity,transform] duration-[var(--motion-duration-fast)] disabled:cursor-not-allowed',
  numeralIdle: 'opacity-35 hover:opacity-70',
  numeralActive: 'scale-125 opacity-100',
} as const

/**
 * Figure tones of a scale
 * @type {Record<'low' | 'middle' | 'high', Tone>}
 */

export const SCALE_NUMERAL_TONES = {
  low: 'danger',
  middle: 'warning',
  high: 'success',
} as const satisfies Record<string, Tone>
