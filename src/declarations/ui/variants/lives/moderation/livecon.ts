/**
 * Livecon in force
 * @type {Record<string, string>}
 */

export const LIVECON_TITLE = {
  row: 'flex flex-wrap items-center justify-between gap-x-6 gap-y-4',
  heading: 'flex min-w-0 items-center gap-4',
  base: 'group flex min-w-0 items-center gap-4 rounded-[var(--radius-lg)] text-left',
  // Only a member allowed to change it feels it as a control
  interactive:
    'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]',
  name: 'text-4xl font-bold tracking-tight sm:text-5xl',
  search: 'w-full sm:w-72',
} as const
