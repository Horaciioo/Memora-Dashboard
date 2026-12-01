import { COURSE_PANEL } from '@/declarations/ui/variants/courses/course/player'

/**
 * Gauge that moves from patience to firmness
 * @type {Record<string, string>}
 */

export const COURSE_SEVERITY = {
  root: 'flex flex-col gap-8',
  text: `${COURSE_PANEL} p-5 sm:p-6`,
  stage: `flex flex-col gap-8 ${COURSE_PANEL} p-6 sm:p-8`,
  ends: 'flex justify-between text-sm font-bold tracking-wide uppercase',
  calm: 'text-[var(--color-success)]',
  firm: 'text-[var(--color-danger)]',
  gauge: 'px-3.5',
  track:
    'relative h-3 rounded-full bg-[linear-gradient(90deg,var(--color-apple-green),var(--color-apple-orange),var(--color-apple-red))]',
  needle:
    'absolute top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[var(--color-surface-raised)] bg-[var(--color-ink)] shadow-[var(--shadow-float)] transition-[left] duration-[1400ms] ease-[var(--motion-ease-spring)]',
  cards: 'grid grid-cols-1 gap-4 md:grid-cols-3',
  card: 'flex cursor-pointer flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-5 text-left shadow-[var(--shadow-sm)] transition-[translate,box-shadow,border-color] duration-[var(--motion-duration-panel)] hover:border-[var(--color-border-strong)]',
  cardLit: '-translate-y-2 border-[var(--color-ink)] shadow-[var(--shadow-float)]',
  chip: 'grid size-10 place-items-center rounded-[var(--radius-md)] bg-[var(--color-surface-sunken)] text-[var(--color-ink)] transition-colors duration-[var(--motion-duration-panel)]',
  chipLit: 'bg-[var(--color-ink)] text-[var(--color-surface)]',
  icon: 'size-6',
  label: 'text-lg font-bold tracking-tight',
  body: 'text-base leading-relaxed text-[var(--color-ink-subtle)]',
} as const
