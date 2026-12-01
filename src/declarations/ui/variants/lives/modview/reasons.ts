/**
 * Saved reasons of the sanction box: picks left, free text right
 * @type {Record<string, string>}
 */

export const MODVIEW_REASONS = {
  columns: 'flex flex-col gap-4 md:grid md:grid-cols-[17rem_minmax(0,1fr)] md:gap-5',
  picks: 'flex min-w-0 flex-col gap-2',
  head: 'text-xs font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  pick: 'flex min-h-14 w-full min-w-0 flex-col justify-center rounded-[var(--radius-md)] border border-[var(--color-border-strong)] px-3 py-2 text-left transition-colors enabled:hover:bg-[var(--color-hover)] disabled:cursor-not-allowed disabled:opacity-50',
  pickOn: 'border-[var(--color-ink)] bg-[var(--color-hover)]',
  pickTitle: 'flex w-full min-w-0 items-center gap-2 text-sm font-bold',
  pickName: 'min-w-0 truncate',
  pickText: 'w-full truncate text-caption text-[var(--color-ink-subtle)]',
  last: 'md:mt-auto',
  empty: 'text-sm text-[var(--color-ink-subtle)] italic',
  write: 'flex min-w-0 flex-col gap-3',
  menus: 'flex flex-col gap-2',
  // Takes the height left by the picks
  field: 'min-h-32 w-full md:min-h-48 md:flex-1',
  star: 'h-5 w-5',
} as const
