import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Decision ladder
 * @type {Record<string, string>}
 */

export const COURSE_LADDER = {
  root: 'flex flex-col items-center gap-3 rounded-[var(--radius-xl)] bg-[var(--color-surface-raised)] p-6 shadow-[var(--shadow-md)]',
  rung: 'course-rung-in flex flex-col items-center gap-2',
  label: PROPERTY_LABEL,
  names: 'flex flex-wrap justify-center gap-2',
  name: 'rounded-full px-4 py-1.5 text-sm font-bold',
  link: 'h-6 w-0.5 bg-[var(--color-border-strong)]',
  top: 'bg-[var(--color-apple-red)] text-[var(--color-on-media)]',
  middle: 'bg-[var(--color-apple-orange)] text-[var(--color-on-media)]',
  bottom: 'bg-[var(--color-apple-green)] text-[var(--color-on-media)]',
  empty: 'text-sm text-[var(--color-ink-subtle)] italic',
} as const
