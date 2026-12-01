/**
 * Custom action buttons
 * @type {Record<string, string>}
 */

export const MODVIEW_ACTION = {
  bar: 'inline-flex shrink-0 items-center gap-0.5 align-middle',
  button:
    'inline-flex h-5 min-w-5 items-center justify-center gap-1 px-0.5 text-xs font-bold whitespace-nowrap opacity-80 hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-25',
  icon: 'h-4 w-4 shrink-0',
} as const

/**
 * Editor of the custom actions
 * @type {Record<string, string>}
 */

export const MODVIEW_ACTION_EDITOR = {
  preview:
    'rounded-[var(--radius-lg)] border border-[var(--glass-thick-line)] bg-[var(--twitch-head)] p-4 shadow-[var(--glass-thick-shadow)]',
  toolbar: 'flex flex-wrap items-center gap-2',
  // Phone: the three buttons share one line
  tools:
    'flex w-full items-center justify-between gap-1 whitespace-nowrap sm:justify-end sm:gap-2 [&>button]:min-w-0 [&>button]:px-2 sm:[&>button]:px-3',
  // Glass over the glow, tone only on the tile
  card: 'glass-thick flex flex-col gap-3 rounded-[var(--radius-lg)] border p-4',
  tile: 'flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[color-mix(in_srgb,var(--tone)_18%,transparent)] text-[var(--tone)]',
  tileIcon: 'h-6 w-6 shrink-0',
  // Glyph alone, in the tone of its kind
  glyph: 'h-6 w-6 shrink-0 text-[var(--tone)]',
  glyphOff: 'opacity-40',
  // Dashed box closing the list, as the other add boxes
  newBox:
    'flex w-full items-center justify-center gap-2 rounded-[var(--radius-lg)] border-2 border-dashed border-[var(--color-border-strong)] py-4 text-sm font-bold text-[var(--color-ink-subtle)] enabled:hover:bg-[var(--color-hover)] disabled:opacity-50',
  dragging: 'opacity-40',
  cardRow: 'flex items-center gap-3',
  cardBody: 'flex min-w-0 flex-1 flex-col gap-0.5',
  cardTitle: 'text-base font-bold',
  cardLine: 'text-sm text-[var(--color-ink-subtle)]',
  cardSide: 'flex shrink-0 items-center gap-3 px-3',
  cardButtons: 'flex shrink-0 flex-col items-start',
  list: 'flex flex-col gap-2',
  item: 'flex flex-col gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] p-2',
  row: 'flex items-center gap-2',
  grip: '-mr-1 -ml-2 flex w-4 shrink-0 cursor-grab items-center justify-center self-stretch text-[var(--color-ink-subtle)] active:cursor-grabbing',
  summary: 'flex min-w-0 flex-1 items-center justify-between gap-2 text-left text-sm font-bold',
  off: 'text-[var(--color-ink-subtle)] line-through',
  turned: 'rotate-180',
  fold: 'text-xs text-[var(--color-ink-subtle)] italic',
  editor: 'flex flex-col gap-4 border-t border-[var(--color-border)] pt-3',
  field: 'flex flex-col gap-1.5',
  label: 'text-xs font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  icons: 'grid grid-cols-5 gap-1',
  iconButton:
    'flex h-9 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] hover:bg-[var(--color-hover)]',
  iconOn: 'border-[var(--color-ink)] bg-[var(--color-hover)]',
  iconGlyph: 'h-4 w-4 shrink-0',
  looks: 'flex flex-wrap items-center gap-2',
} as const

/**
 * Buttons above the chat box
 * @type {Record<string, string>}
 */

export const MODVIEW_CHAT_BUTTONS = {
  bar: 'flex max-h-28 flex-wrap items-center gap-1 overflow-y-auto',
  button:
    'flex h-8 min-w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-2 text-sm font-bold whitespace-nowrap text-[color-mix(in_oklab,var(--tone,var(--color-ink))_70%,var(--color-ink))] enabled:hover:bg-[var(--color-hover)] disabled:cursor-not-allowed disabled:opacity-40 max-sm:h-11 max-sm:min-w-11',
  icon: 'h-4 w-4 shrink-0',
  // A finger drags, never scrolls
  grip: 'touch-none',
  // Scroll stays while rows swap
  list: '[overflow-anchor:none]',
  variable:
    'rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] px-1.5 py-0.5 font-mono text-xs font-bold hover:bg-[var(--color-hover)]',
  note: 'text-sm text-[var(--color-ink-subtle)]',
} as const
