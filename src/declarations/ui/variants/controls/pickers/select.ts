import { NEST_TINT } from '@/declarations/ui/nest'
import type { AvatarSize } from '@/declarations/ui/variants/surfaces'
import { EMPTY_VALUE } from '@/declarations/ui/variants/controls/fields/property'

/**
 * Select menu styles
 * @type {Record<string, string>}
 */

export const SELECT_MENU_STYLES = {
  trigger:
    'flex min-w-0 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-field-border)] bg-[var(--color-field)] px-3 py-2 text-left text-sm text-[var(--color-on-field)] transition-colors hover:border-[var(--color-field-border-strong)] disabled:pointer-events-none disabled:opacity-60',
  // No field box, a hover wash only
  triggerBare:
    'flex min-w-0 items-center gap-2 rounded-[var(--radius-lg)] px-2 py-1.5 text-left text-sm text-[var(--color-ink)] transition-colors hover:bg-[var(--color-hover)] disabled:pointer-events-none disabled:opacity-60',
  // Arcade field: chip fill like the other play inputs
  triggerPlay:
    'flex min-h-11 w-full min-w-0 items-center gap-2 rounded-xl bg-play-lift px-3 text-left text-sm font-semibold text-[var(--play-ink)] transition-colors hover:bg-play-press focus-visible:outline-3 focus-visible:outline-[var(--play-key)] disabled:pointer-events-none disabled:opacity-60',
  chevronPlay: 'text-[var(--play-ink-faint)]',
  invalid: 'border-[var(--color-danger)]',
  // Chevron trails the text
  value: 'flex min-w-0 items-center gap-2 truncate',
  placeholder: `truncate ${EMPTY_VALUE}`,
  // A real choice in Play, never an empty value
  placeholderPlay: 'truncate',
  // Category heading inside the list
  group:
    'px-2.5 pt-5 pb-1.5 text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  chevron: 'h-4 w-4 shrink-0 text-[var(--color-on-field-subtle)] transition-transform',
  chevronOpen: 'rotate-180',
  panel:
    'popover-enter fixed z-[70] flex max-h-72 flex-col gap-2 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] glass-panel p-2 shadow-[var(--shadow-lg)]',
  search: `w-full shrink-0 rounded-[var(--radius-lg)] ${NEST_TINT} px-3 py-2 text-sm outline-none placeholder:text-[var(--color-ink-subtle)]`,
  // Rows breathe
  list: `flex flex-1 flex-col gap-0.5 overflow-y-auto rounded-[var(--radius-lg)] ${NEST_TINT} p-1`,
  option:
    'flex w-full items-center gap-3 rounded-[var(--radius-md)] px-2.5 text-left opacity-60 transition-[background-color,opacity] hover:bg-[var(--color-hover)] hover:opacity-100',
  optionActive: 'bg-[var(--color-hover)] opacity-100',
  optionDisabled: 'cursor-not-allowed opacity-50',
  scrim: 'fixed inset-0 z-[65] bg-transparent',
  // Chosen entry
  optionSelected:
    'bg-linear-to-r from-[var(--color-picker-wash-strong)] via-[var(--color-picker-wash)] to-transparent font-semibold text-[var(--color-ink)] opacity-100',
  optionLabel: 'min-w-0 flex-1 truncate',
  tag: 'shrink-0 text-micro font-bold tracking-wide uppercase',
  check: 'h-4 w-4 shrink-0 text-[var(--color-success)]',
  // Cell holding the check or the mark
  lead: 'flex shrink-0 items-center justify-center',
  leadGlyph: 'h-4 w-4',
  // Game logo cell
  leadLogo: 'size-6',
  leadPortrait: 'h-6 w-6',
  leadPortraitLarge: 'h-8 w-8',
  empty: 'px-3 py-4 text-center text-xs text-[var(--color-ink-subtle)]',
  // Inset rule between the clearing entry and the real options
  divider: 'mx-1 my-1 h-px shrink-0 bg-[var(--color-border)]',
  // Pinned link above the options
  action:
    'flex shrink-0 items-center gap-2 px-3 py-2 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-hover)]',
  actionIcon: 'h-4 w-4 shrink-0 text-[var(--color-ink-subtle)]',
  // Selected entries on the trigger
  tags: 'flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1.5',
  entry: 'inline-flex min-w-0 items-center gap-2',
} as const

/**
 * Trigger and option classes per select size
 * @type {Record<SelectMenuSize, { trigger: string, option: string }>}
 */

export const SELECT_MENU_SIZES = {
  compact: { trigger: 'w-auto min-w-0 max-w-44 px-2.5 py-1.5 text-xs', option: 'py-1.5 text-sm' },
  block: { trigger: 'w-full', option: 'py-1.5 text-sm' },
  large: { trigger: 'w-full px-3 py-2.5 text-base', option: 'py-2.5 text-sm' },
} as const

/**
 * Select size token
 * @type {keyof typeof SELECT_MENU_SIZES}
 */

export type SelectMenuSize = keyof typeof SELECT_MENU_SIZES

/**
 * Portrait size drawn beside an option
 * @type {Record<SelectMenuSize, AvatarSize>}
 */

export const SELECT_MENU_MARK_SIZES = {
  compact: 'xs',
  block: 'xs',
  large: 'sm',
} as const satisfies Record<SelectMenuSize, AvatarSize>
