import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Navigation sheet of the phone
 * @type {Record<string, string>}
 */

export const NAV_SHEET = {
  stack: 'nav-sheet flex flex-col gap-4',
  // Boxed account left, bare bell right
  accountRow: 'flex items-center justify-between gap-3',
  notifications:
    'relative flex size-11 shrink-0 items-center justify-center text-[var(--color-ink)]',
  notificationsIcon: 'size-5 shrink-0',
  dot: 'absolute top-2 right-2 size-2 rounded-full bg-[var(--color-danger)]',
  account:
    'glass-panel flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-[var(--radius-lg)] px-3 text-left text-body font-semibold transition-colors',
  accountName: 'min-w-0 flex-1 truncate',
} as const

/**
 * Phone dock, Home in the middle and the menu closing the row
 * @type {Record<string, string>}
 */

export const MOBILE_DOCK = {
  bar: 'dock-glass fixed inset-x-0 bottom-0 z-40 flex h-[calc(var(--shell-dock-h)+env(safe-area-inset-bottom))] items-center justify-around rounded-none border-x-0 border-b-0 px-1.5 pb-[env(safe-area-inset-bottom)] md:hidden print:hidden',
  item: 'relative flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-full transition-colors active:bg-[var(--color-hover)] motion-reduce:transition-none',
  itemRest: 'text-[var(--color-ink-subtle)]',
  itemActive: 'text-[var(--color-ink-accent)]',
  icon: 'size-6 shrink-0',
  label: 'max-w-full truncate px-1 text-micro leading-none font-semibold',
  // Home sits raised in the middle
  home: 'relative flex size-12 shrink-0 items-center justify-center rounded-full shadow-[var(--shadow-md)] transition-transform active:scale-95 motion-reduce:transition-none',
  homeRest: 'bg-[var(--color-surface-raised)] text-[var(--color-ink)]',
  homeActive: 'bg-[var(--color-brand-600)] text-[var(--color-on-brand)]',
  homeIcon: 'size-6',
  dot: 'absolute top-2 left-[calc(50%+0.4rem)] size-2 rounded-full bg-[var(--color-danger)]',
} as const

/**
 * Account sheet classes
 * @type {Record<string, string>}
 */

export const ACCOUNT_SHEET = {
  stack: 'flex flex-col',
  row: 'flex flex-wrap items-center justify-between gap-2 pb-2',
  label: PROPERTY_LABEL,
  divider: 'h-px bg-[var(--color-border)]',
  // View switch, set apart from the theme row
  switchRule: 'my-3 h-px bg-[var(--color-border)]',
  // A single row of glyph-only actions
  iconRow: 'flex items-stretch',
  // Colour lives in the exclusive tones below
  iconButton: 'flex flex-1 items-center justify-center py-2 transition-colors',
  iconIdle: 'text-[var(--color-ink-subtle)] hover:text-[var(--color-ink)]',
  // Softened red
  iconButtonDanger: 'text-[var(--color-danger)]/65 hover:text-[var(--color-danger)]',
  icon: 'h-5 w-5',
  iconDivider: 'w-px shrink-0 bg-[var(--color-border)]',
  dot: 'absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[var(--color-danger)] ring-2 ring-[var(--color-surface-raised)]',
  signOutForm: 'flex flex-1',
  // Bottom sheet version, every block on the middle axis
  sheet: 'flex flex-col items-stretch gap-6',
  sheetBlock: 'flex flex-col items-center gap-3',
  sheetLabel: PROPERTY_LABEL,
  sheetActions: 'grid grid-cols-2 gap-3',
  sheetAction:
    'flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-sm font-semibold transition-colors active:bg-[var(--color-hover)]',
  sheetActionDanger: 'text-[var(--color-danger)]',
  sheetActionIcon: 'size-5 shrink-0',
} as const
