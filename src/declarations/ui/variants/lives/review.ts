/**
 * Voice check-in box
 * @type {Record<string, string>}
 */

export const REVIEW_CARD = {
  root: '@container flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface p-4 sm:p-5',
  head: 'flex flex-wrap items-center gap-x-3 gap-y-2',
  title: 'text-section font-bold tracking-tight',
  meta: 'text-caption text-[var(--color-ink-subtle)]',
  tags: 'flex flex-wrap items-center gap-2',
  // Equal width choices
  actions: 'grid gap-2 border-t border-[var(--color-border)] pt-4 sm:auto-cols-fr sm:grid-flow-col',
  // Same row for every property
  rows: '[&_dl]:flex [&_dl]:flex-col [&_dl]:gap-0 [&_dl>div]:grid [&_dl>div]:gap-x-6 [&_dl>div]:gap-y-1 [&_dl>div]:border-b [&_dl>div]:border-[var(--color-border)] [&_dl>div]:py-3 [&_dl>div:last-child]:border-b-0 sm:[&_dl>div]:grid-cols-[10rem_minmax(0,1fr)]',
  well: 'rounded-[var(--radius-md)] bg-[var(--color-surface-sunken)] p-3',
  decision:
    'flex flex-col gap-1 rounded-[var(--radius-md)] border border-[var(--color-border)] p-3 text-sm',
  decisionTitle: 'font-semibold',
  feeling: 'whitespace-pre-line',
} as const
