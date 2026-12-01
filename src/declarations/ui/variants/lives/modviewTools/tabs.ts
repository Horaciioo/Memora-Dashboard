/**
 * Tabs of the AutoMod window
 * @type {Record<string, string>}
 */

export const MODVIEW_TABS = {
  // Pink heading of a window, doubles as a button
  title: 'min-w-0 truncate text-sm font-bold tracking-tight text-[var(--color-ink-accent)]',
  icon: 'flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  iconOn: 'text-[var(--color-ink)]',
  iconGlyph: 'h-4 w-4',
  list: 'relative flex min-w-0 flex-1 items-center gap-0.5',
  // Box gliding under the open tab
  box: 'relative flex flex-col',
  tab: 'relative flex min-w-0 items-center gap-1.5 rounded-[var(--radius-md)] px-2 py-1 text-xs font-bold tracking-tight text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)]',
  // Keeps its words whole when the window narrows
  tabFixed: 'shrink-0',
  tabOn: 'text-[var(--color-ink)]',
  tabLabel: 'truncate',
  badge:
    'min-w-5 shrink-0 rounded-full bg-[var(--color-danger)] px-1.5 text-center text-micro font-bold text-[var(--color-on-solid)] tabular-nums',
} as const
