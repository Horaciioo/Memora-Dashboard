import { EMPTY_VALUE, PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Availability picker classes
 * @type {Record<string, string>}
 */

export const AVAILABILITY_PICKER = {
  list: 'flex flex-col gap-0.5',
  option:
    'flex w-full items-center gap-2.5 rounded-[var(--radius-md)] px-2 py-1.5 text-left text-sm font-semibold transition-colors hover:bg-[var(--color-hover)]',
  optionActive: 'bg-[var(--color-hover)]',
  text: 'flex min-w-0 flex-col',
  note: 'truncate text-xs font-normal text-[var(--color-ink-subtle)]',
  mark: 'size-3.5 shrink-0',
  // Discord-style row: dot, name, caret
  menu: 'flex flex-col gap-0.5',
  rowLabel: 'min-w-0 flex-1 truncate',
  caret: 'size-3.5 shrink-0 text-[var(--color-ink-subtle)]',
  // Side menu lifted to the body, beside its row
  flyout:
    'surface-enter fixed z-[80] rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-1.5 shadow-[var(--shadow-lg)]',
  badge:
    'absolute -right-0.5 -bottom-0.5 grid size-3.5 place-items-center rounded-full bg-[var(--color-surface-raised)]',
} as const

/**
 * Account menu classes
 * @type {Record<string, string>}
 */

export const ACCOUNT_BLOCK = {
  trigger:
    'flex w-full items-center gap-2.5 rounded-[var(--radius-md)] px-2 py-2 text-left transition-colors hover:bg-[var(--color-surface)]',
  name: 'truncate text-sm font-semibold',
  meta: 'truncate font-[family-name:var(--font-mono)] text-xs tracking-wide text-[var(--color-ink-subtle)]',
} as const

/**
 * Latest notifications of the account box
 * @type {Record<string, string>}
 */

export const ACCOUNT_NOTIFICATIONS = {
  wrapper: 'flex flex-col gap-1',
  head: 'flex items-center justify-between gap-2 px-1 pt-1',
  heading: PROPERTY_LABEL,
  seeAll:
    'text-xs font-semibold text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)]',
  empty: `px-1 py-2 text-sm ${EMPTY_VALUE}`,
} as const
