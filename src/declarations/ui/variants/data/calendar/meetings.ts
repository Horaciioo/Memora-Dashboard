/**
 * Calendar shown under a meeting
 * @type {Record<string, string>}
 */

export const MEETING_CALENDAR = {
  card: 'flex flex-wrap items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-4 py-3 text-sm',
  cardWhen: 'min-w-0 flex-1 font-semibold first-letter:uppercase',
  // One month, as wide as the boxes above
  panel:
    'flex w-full flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-4 shadow-[var(--shadow-sm)]',
  head: 'flex items-center justify-between gap-2',
  title: 'text-sm font-bold tracking-wide uppercase',
  steps: 'flex items-center gap-1',
  step: 'flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-base transition-colors hover:bg-[var(--color-hover)]',
  grid: 'grid grid-cols-7 gap-1',
  weekday:
    'pb-1 text-center text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  day: 'flex h-11 cursor-pointer flex-col items-center justify-center gap-px rounded-[var(--radius-sm)] text-xs tabular-nums transition-colors hover:bg-[var(--color-hover)]',
  dayOutside: 'text-[var(--color-ink-subtle)] opacity-40',
  dayInPeriod: 'bg-[var(--color-brand-soft)] font-semibold',
  dayToday: 'ring-2 ring-[var(--color-pick)] ring-inset',
  dayCount: 'text-[0.625rem] leading-none font-bold text-[var(--color-ink-subtle)]',
}
