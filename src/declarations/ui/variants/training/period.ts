/**
 * Timeline cut into periods
 * @type {Record<string, string>}
 */

export const PERIOD_TIMELINE = {
  card: '@container overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface',
  // Sunken band apart from content
  strip:
    'flex overflow-x-auto border-b border-[var(--color-border)] bg-[var(--color-surface-sunken)] px-1 py-3 @lg:px-2 @lg:py-4',
  stop: 'relative flex min-w-0 flex-1 basis-0 justify-center',
  link: 'dash-x absolute top-4 left-[calc(50%+1.25rem)] w-[calc(100%-2.5rem)] @lg:top-5 @lg:left-[calc(50%+1.75rem)] @lg:w-[calc(100%-3.5rem)] [li:last-child>&]:hidden',
  linkDone: 'dash-done',
  pick: 'relative flex w-full cursor-pointer flex-col items-center gap-1.5 rounded-[var(--radius-md)] px-0.5 py-1 text-center transition-colors hover:bg-[var(--color-hover)]',
  // Picked period underlined
  pickSelected:
    'after:absolute after:-bottom-3 after:inset-x-3 @lg:after:-bottom-4 @lg:after:inset-x-5 after:h-[3px] after:rounded-full after:bg-[var(--color-ink)]',
  glyph: 'size-6 @lg:size-8',
  glyphSelected: 'course-pop',
  tint: {
    done: 'text-[var(--color-ink-subtle)]',
    current: 'text-[var(--color-ink-accent)]',
    late: 'text-[var(--color-danger)]',
    upcoming: 'text-[var(--color-ink-subtle)] opacity-60',
  },
  // Narrow frise keeps glyphs only
  stopName: 'sr-only font-bold @lg:not-sr-only @lg:text-caption',
  // Header repeats it on phone
  stopStatus: 'hidden @lg:block',
  nameState: {
    done: 'text-[var(--color-ink-subtle)] line-through',
    current: 'text-[var(--color-ink-accent)]',
    late: 'text-[var(--color-danger)]',
    upcoming: 'text-[var(--color-ink-muted)]',
  },
  head: 'flex items-start justify-between gap-3 p-4 sm:p-5',
  title: 'flex min-w-0 flex-col gap-0.5',
  name: 'text-section font-bold tracking-tight',
  lead: 'text-caption text-[var(--color-ink-subtle)]',
  dates: 'text-caption font-semibold text-[var(--color-ink-muted)]',
  body: 'border-t border-[var(--color-border)] p-4 sm:p-5',
} as const
