import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Creator picker classes
 * @type {Record<string, string>}
 */

export const CREATOR_PICKER = {
  wrapper: 'flex flex-col gap-2',
  head: 'flex flex-wrap items-center gap-2',
  label: `px-0.5 ${PROPERTY_LABEL}`,
  list: 'flex flex-wrap items-center gap-1.5',
  centered: 'items-center',
  headCentered: 'justify-center',
  listCentered: 'justify-center gap-2.5',
  option:
    'flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-2 transition-[opacity,box-shadow] hover:opacity-100 disabled:pointer-events-none disabled:opacity-40',
  optionIdle: 'opacity-50 ring-transparent',
  optionActive: 'opacity-100 ring-[var(--accent)]',
  optionIcon: 'h-5 w-5 shrink-0 text-[var(--color-ink-subtle)]',
} as const

/**
 * Creator switch classes
 * @type {Record<string, string>}
 */

export const CREATOR_SWITCH = {
  wrapper: 'relative flex shrink-0 items-center justify-center',
  trigger:
    'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)]',
  triggerIcon: 'h-5 w-5 shrink-0',
  panel:
    'rail-reset absolute top-1/2 left-full z-50 ml-2 flex -translate-y-1/2 items-center rounded-[var(--radius-full)] border border-[var(--color-border)] glass-panel p-1.5 shadow-[var(--shadow-md)] transition-[opacity,transform,visibility] duration-[var(--motion-duration-panel)] ease-[var(--motion-ease-out)] motion-reduce:transition-none',
  panelOpen: 'visible translate-x-0 opacity-100',
  // Kept mounted so the way out animates like the way in
  panelShut: 'invisible -translate-x-3 opacity-0',
} as const

/**
 * Creator and account menu classes
 * @type {Record<string, string>}
 */

export const CREATOR_MENU = {
  wrapper: 'relative min-w-0 flex-1',
  trigger:
    'flex w-full min-w-0 items-center gap-2 rounded-[var(--radius-lg)] px-1.5 py-1 text-left transition-colors hover:bg-[var(--color-hover)]',
  // Folded rail, portrait alone
  triggerBare: 'w-auto flex-none justify-center gap-0 p-1',
  portrait: 'relative shrink-0',
  // Unopened notifications, softened red
  dot: 'absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-[var(--color-danger)]/70 ring-2 ring-[var(--color-surface-raised)]',
  name: 'rail-fold min-w-0 flex-1 truncate text-sm font-medium',
  chevron: 'rail-fold h-3.5 w-3.5 shrink-0 transition-transform motion-reduce:transition-none',
  // Closed points down
  chevronShut: 'rotate-0',
  chevronOpen: 'rotate-180',
  // Portrait beside the name, not above
  head: 'flex shrink-0 flex-col items-center gap-1 border-b border-[var(--color-border)] px-4 py-3 text-center',
} as const

/**
 * Creator view unrolled above the account row
 * @type {Record<string, string>}
 */

export const CREATOR_VIEW = {
  // Height unrolls from nothing
  fold: 'grid transition-[grid-template-rows] duration-[var(--motion-duration-panel)] ease-[var(--motion-ease-out)] motion-reduce:transition-none',
  foldOpen: 'grid-rows-[1fr]',
  foldShut: 'grid-rows-[0fr]',
  foldInner: 'min-h-0 overflow-hidden',
  list: 'flex max-h-48 flex-col overflow-y-auto',
  row: 'flex w-full min-w-0 items-center gap-2 rounded-[var(--radius-md)] px-1.5 py-1 text-left text-sm transition-colors',
  rowPick: 'hover:bg-[var(--color-hover)]',
  rowCurrent: 'font-semibold',
  rowGlyph: 'size-6 shrink-0',
  label: 'min-w-0 flex-1 truncate',
  rule: 'mx-1 my-1.5 h-px bg-[var(--color-border)]',
  button:
    'flex size-7 shrink-0 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  buttonIcon: 'size-[1.125rem]',
} as const
