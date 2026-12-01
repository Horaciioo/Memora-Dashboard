import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Opening and closing pages of a course
 * @type {Record<string, string>}
 */

export const COURSE_PAGES = {
  page: 'course-erase-in mx-auto flex w-full max-w-3xl flex-col gap-8',
  kicker: PROPERTY_LABEL,
  title: 'text-3xl font-bold tracking-tight text-balance sm:text-4xl',
  section: 'flex flex-col gap-3',
  heading: 'text-lg font-bold tracking-tight',
  text: 'text-body leading-relaxed',
  outline: 'flex flex-col gap-2',
  outlineItem:
    'flex items-center gap-3 rounded-[var(--radius-lg)] bg-[var(--color-surface-raised)] px-4 py-3 text-body font-bold shadow-[var(--shadow-sm)]',
  outlineIndex:
    'flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-600)] text-sm font-bold text-[var(--color-on-brand)]',
  start: 'self-start',
  end: 'text-5xl font-bold tracking-tight sm:text-6xl',
  scale: 'flex flex-col gap-2',
  scaleRow: 'flex flex-wrap items-center gap-2',
  scaleEdge: 'text-sm text-[var(--color-ink-subtle)]',
  scaleDots: 'flex flex-wrap gap-1.5',
  scaleDot:
    'flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--color-border)] text-sm font-bold transition-[border-color,background-color,color,transform] hover:-translate-y-0.5 hover:border-[var(--color-border-strong)]',
  scaleDotPicked:
    'border-[var(--color-brand-600)] bg-[var(--color-brand-600)] text-[var(--color-on-brand)]',
  comment:
    'min-h-28 w-full rounded-[var(--radius-lg)] border-2 border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-body outline-none focus:border-[var(--color-ink-subtle)]',
} as const
