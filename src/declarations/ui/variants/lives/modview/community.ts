/**
 * Community window
 * @type {Record<string, string>}
 */

export const MODVIEW_COMMUNITY = {
  search: 'px-1.5 py-3',
  field:
    'flex w-full items-center gap-2 rounded-[var(--radius-lg)] border-2 border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-sm focus-within:border-[var(--color-ink-subtle)]',
  searchIcon: 'h-4 w-4 shrink-0 text-[var(--color-ink-subtle)]',
  input: 'min-w-0 flex-1 bg-transparent outline-none',
  group:
    'mx-2 mb-8 flex flex-col gap-2.5 rounded-[var(--radius-lg)] px-2 pb-2 transition-[background-color,box-shadow]',
  groupLit: 'bg-[var(--color-brand-100)] ring-2 ring-[var(--color-pick)]',
  // Title centred between two rules
  groupHead: 'flex items-center gap-3 pb-1 text-sm font-bold',
  groupRule: 'h-px min-w-4 flex-1 bg-[var(--color-border-strong)]',
  groupName: 'flex items-center gap-2',
  groupIcon: 'h-4 w-4 shrink-0 text-[var(--color-ink-accent)]',
  member:
    'flex w-full cursor-pointer items-center gap-2.5 py-1 text-[0.8125rem] font-medium hover:underline',
  memberAvatar: 'shrink-0 !h-5 !w-5 text-[0.4375rem]',
  empty: 'text-center text-xs text-[var(--color-ink-subtle)] italic',
} as const
