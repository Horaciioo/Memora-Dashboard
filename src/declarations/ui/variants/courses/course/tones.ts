/**
 * Colour families of the illustrations
 * @type {Record<string, string>}
 */

export const COURSE_TONES = {
  neutral: 'bg-[var(--color-surface-sunken)] text-[var(--color-ink)]',
  brand: 'bg-[var(--color-brand-100)] text-[var(--color-brand-800)]',
  info: 'bg-[var(--color-info-soft)] text-[var(--color-info)]',
  success: 'bg-[var(--color-success-soft)] text-[var(--color-success)]',
  caution: 'bg-[var(--color-caution-soft)] text-[var(--color-caution)]',
  danger: 'bg-[var(--color-danger-soft)] text-[var(--color-danger)]',
} as const

/**
 * Text colour of a role name
 * @type {Record<string, string>}
 */

export const COURSE_TONE_TEXT = {
  neutral: 'text-[var(--color-ink)]',
  brand: 'text-[var(--color-ink-accent)]',
  info: 'text-[var(--color-info)]',
  success: 'text-[var(--color-success)]',
  caution: 'text-[var(--color-caution)]',
  danger: 'text-[var(--color-danger)]',
} as const

/**
 * Colour of the bold words of a text
 * @type {Record<string, string>}
 */

export const COURSE_STRONG_TONES = {
  neutral: '',
  brand: '[&_strong]:text-[var(--color-ink-accent)]',
  info: '[&_strong]:text-[var(--color-info)]',
  success: '[&_strong]:text-[var(--color-success)]',
  caution: '[&_strong]:text-[var(--color-caution)]',
  danger: '[&_strong]:text-[var(--color-danger)]',
} as const
