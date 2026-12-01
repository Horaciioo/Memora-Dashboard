import { COURSE_PANEL } from '@/declarations/ui/variants/courses/course/player'

/**
 * Bilan tab of a candidate: tally, verdict and the commented questions
 * @type {Record<string, string>}
 */

export const BILAN = {
  stack: 'flex flex-col gap-8',
  verdictBox: 'flex flex-col gap-5',
  tally: 'max-w-xl',
  groups: 'flex flex-col gap-6',
  empty: 'flex flex-col items-center gap-2 py-6 text-sm italic text-[var(--color-ink-subtle)]',
  groupTitle: 'text-lg font-bold tracking-tight',
  grid: 'grid grid-cols-1 gap-3 md:grid-cols-2',
  card: `flex min-w-0 flex-col gap-3 ${COURSE_PANEL} p-4`,
  cardHead: 'flex items-start justify-between gap-3',
  cardPrompt: 'min-w-0 flex-1 text-sm font-bold leading-snug',
  cardMore: 'cursor-pointer text-xs font-semibold text-[var(--color-ink-subtle)] hover:underline',
  comment: 'flex flex-col gap-0.5 border-t border-[var(--color-border)] pt-2 text-sm',
  meta: 'text-xs text-[var(--color-ink-subtle)]',
} as const
