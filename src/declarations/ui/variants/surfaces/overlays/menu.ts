/**
 * Menu styles
 * @type {Record<string, string>}
 */

export const MENU_STYLES = {
  panel:
    'surface-enter fixed z-[70] flex min-w-52 flex-col gap-2 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] glass-panel p-2 shadow-[var(--shadow-lg)]',
  item: 'flex min-h-11 w-full items-center gap-2.5 rounded-[var(--radius-md)] px-3 py-1.5 text-left text-sm active:bg-[var(--color-hover)] disabled:pointer-events-none disabled:opacity-40 md:min-h-10',
  danger: 'text-[var(--color-danger)]',
  icon: 'h-4 w-4 shrink-0 opacity-70',
  separator: 'my-1 h-px bg-[var(--color-border)]',
  label: 'px-3 py-1 text-xs font-semibold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  shortcut: 'ml-auto text-xs text-[var(--color-ink-subtle)]',
  search:
    'w-full rounded-[var(--radius-lg)] border border-[var(--color-pick)] bg-[var(--color-field)] px-2.5 py-1.5 text-sm outline-none placeholder:text-[var(--color-ink-subtle)]',
  heading: 'px-3 pt-1.5 pb-1 text-xs font-semibold text-[var(--color-ink-subtle)]',
  chevron: 'ml-auto h-4 w-4 shrink-0 opacity-60',
  empty: 'px-3 py-2 text-sm text-[var(--color-ink-subtle)]',
  scroll: 'flex max-h-[min(70vh,28rem)] flex-col gap-2 overflow-y-auto',
} as const

/**
 * Selection menu styles
 * @type {Record<string, string>}
 */

export const SELECTION_MENU_STYLES = {
  panel:
    'surface-enter fixed z-[60] flex w-64 flex-col gap-2 rounded-[var(--radius-xl)] border border-[var(--color-border)] glass-panel p-2 shadow-[var(--shadow-lg)]',
  search:
    'w-full rounded-[var(--radius-md)] border border-[var(--color-pick)] bg-[var(--color-field)] px-2.5 py-1.5 text-sm outline-none placeholder:text-[var(--color-ink-subtle)]',
  heading: 'px-2.5 pt-2 pb-1 text-xs font-semibold text-[var(--color-ink-subtle)]',
  item: 'flex min-h-10 w-full items-center gap-2.5 rounded-[var(--radius-md)] px-3 py-1.5 text-left text-sm active:bg-[var(--color-hover)] focus-visible:outline-none',
  danger: 'text-[var(--color-danger)]',
  icon: 'h-4 w-4 shrink-0 opacity-70',
  separator: 'mx-1 my-0.5 h-px bg-[var(--color-border)]',
  shortcut: 'ml-auto text-xs text-[var(--color-ink-subtle)]',
  footer: 'px-2.5 pt-1 pb-1.5 text-xs text-[var(--color-ink-subtle)]',
  empty: 'px-2.5 py-2 text-sm text-[var(--color-ink-subtle)] italic',
} as const
