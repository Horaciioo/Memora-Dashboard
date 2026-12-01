/**
 * Team window
 * @type {Record<string, string>}
 */

export const MODVIEW_TEAM = {
  list: 'flex flex-col gap-3 p-2',
  section: 'flex flex-col',
  // Title centred between two rules
  sectionHead: 'flex items-center gap-3 px-2 pb-1 text-sm font-bold',
  sectionRule: 'h-px min-w-4 flex-1 bg-[var(--color-border-strong)]',
  sectionTitle: 'flex items-center gap-2',
  sectionGlyph: 'size-4 shrink-0',
  member:
    'flex w-full items-center gap-3 rounded-[var(--radius-md)] px-2 py-2 text-left transition-colors hover:bg-[var(--color-hover)]',
  memberFocus:
    'bg-gradient-to-r from-[var(--focus-tone)] to-[var(--focus-tone-soft)] text-white hover:bg-transparent',
  name: 'min-w-0 flex-1 truncate text-sm font-semibold',
  memberCoordinator: 'bg-[color-mix(in_srgb,var(--color-gold-400)_14%,transparent)]',
  portrait: 'relative shrink-0',
  badge:
    'absolute -right-1 -bottom-1 flex size-4 items-center justify-center rounded-full bg-[var(--color-surface-raised)] shadow-[var(--shadow-sm)]',
  badgeGlyph: 'size-3',
  dot: 'size-2.5 shrink-0 rounded-full bg-[var(--color-success)]',
  offline: 'cursor-not-allowed opacity-60',
  tag: 'shrink-0 text-xs font-bold',
  reinforce: 'p-2',
  planned: 'shrink-0 text-xs text-[var(--color-ink-subtle)] italic tabular-nums',
  focus: 'px-3 py-1.5 text-xs font-semibold text-[var(--color-ink-accent)]',
} as const

/**
 * Internal chat of a live
 * @type {Record<string, string>}
 */

export const MODVIEW_TEAM_CHAT = {
  box: 'relative flex h-[calc(55dvh-5rem)] min-h-72 flex-col',
  boxFill: 'h-full min-h-0',
  list: 'flex min-h-0 flex-1 flex-col overflow-y-auto px-1 pt-4 pb-1.5',
  line: 'group/line relative flex flex-col',
  // Bar floating over the top right corner of a hovered message
  reactBar:
    'glass-panel absolute -top-3 right-2 z-10 flex items-center gap-0.5 rounded-xl border border-[var(--color-border-strong)] p-0.5 opacity-0 shadow-[var(--shadow-lg)] group-hover/line:opacity-100 focus-within:opacity-100',
  reactBarOn: 'opacity-100',
  reactDivider: 'mx-0.5 h-5 w-px bg-[var(--color-border-strong)]',
  row: 'mt-3 flex gap-2 rounded-lg px-2 pt-1.5 pb-0 first:mt-0 hover:bg-[var(--color-hover)]',
  follow:
    'rounded-lg py-px pr-2 pl-10 text-[0.8125rem] leading-snug break-words whitespace-pre-wrap hover:bg-[var(--color-hover)]',
  rowMentioned: 'bg-[color-mix(in_srgb,var(--color-gold-400)_14%,transparent)]',
  body: 'flex min-w-0 flex-1 flex-col text-[0.8125rem] leading-snug break-words whitespace-pre-wrap',
  meta: 'mb-1 flex items-center gap-1.5',
  author: 'truncate text-[0.8125rem] font-bold',
  time: 'ml-auto shrink-0 text-[0.65rem] font-medium text-[var(--color-ink-subtle)] tabular-nums',
  mention:
    'rounded bg-[color-mix(in_srgb,var(--color-ink)_14%,transparent)] px-1 font-semibold text-[var(--color-ink)]',
  // Dashed frame centred in the list
  emptyBox: 'my-auto mx-1 !border-2 !border-dashed !bg-transparent !shadow-none',
  // Filled box holding the room glyphs
  tabs: 'm-1.5 flex gap-1 rounded-xl bg-[color-mix(in_srgb,var(--color-ink)_12%,transparent)] p-1',
  tab: 'grid flex-1 cursor-pointer place-items-center rounded-lg py-1.5 text-[var(--color-ink-subtle)] hover:text-[var(--color-ink)]',
  tabOn: 'bg-[var(--color-surface-raised)] text-[var(--color-ink)] shadow-sm',
  tabUnread:
    'relative after:absolute after:top-1 after:right-2 after:size-1.5 after:rounded-full after:bg-[var(--color-danger)]',
  typing:
    'flex h-5 items-center gap-1.5 px-3 text-[0.7rem] font-medium text-[var(--color-ink-subtle)]',
  typingDots:
    'inline-flex items-center gap-0.5 [&>span]:size-1 [&>span]:rounded-full [&>span]:bg-current',
  reactions: 'mt-1 mb-0.5 flex flex-wrap items-center gap-1 pl-10',
  chip: 'inline-flex cursor-pointer items-center gap-1 rounded-full bg-[color-mix(in_srgb,var(--color-ink)_10%,transparent)] px-2 py-px text-xs font-semibold hover:bg-[var(--color-hover)]',
  chipMine: 'bg-[color-mix(in_srgb,var(--color-apple-green)_24%,transparent)]',
  picker:
    'popover-enter glass-panel absolute top-full right-0 z-20 mt-1 flex gap-0.5 rounded-xl border border-[var(--color-border-strong)] p-1 shadow-[var(--shadow-lg)]',
  pickerItem:
    'grid size-7 cursor-pointer place-items-center rounded-lg text-base hover:bg-[var(--color-hover)]',
  older: 'self-center text-xs font-semibold text-[var(--color-ink-accent)] hover:underline',
  empty: 'px-3 py-4 text-center text-xs text-[var(--color-ink-subtle)]',
  composer: 'flex flex-col border-t border-[var(--color-border-strong)]',
  mentions:
    'flex flex-wrap items-center gap-1.5 border-b border-[var(--color-border-strong)] px-3 py-2.5',
  mentionButton:
    'cursor-pointer rounded-md bg-[color-mix(in_srgb,var(--color-ink)_10%,transparent)] px-2 py-0.5 text-[0.7rem] font-semibold whitespace-nowrap text-[var(--color-ink-subtle)] hover:text-[var(--color-ink)]',
  inputBar: 'flex items-center gap-2 px-3 py-2',
  field:
    'block max-h-28 min-h-9 min-w-0 flex-1 resize-none rounded-full bg-[color-mix(in_srgb,var(--room)_16%,transparent)] px-4 py-2 text-[0.8125rem] placeholder:text-[var(--color-ink-subtle)] focus:bg-[color-mix(in_srgb,var(--room)_22%,transparent)] focus:outline-none focus-visible:!rounded-full focus-visible:!border-transparent focus-visible:!shadow-none',
  suggest:
    'popover-enter glass-panel absolute right-2 bottom-full left-2 z-10 mb-1 flex flex-col overflow-hidden rounded-xl border border-[var(--color-border-strong)] p-1 shadow-[var(--shadow-lg)]',
  suggestItem:
    'flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[0.8125rem] font-semibold',
  suggestOn: 'text-[var(--color-ink)] hover:bg-transparent',
  // Glass pill gliding under the open item
  pill: 'tab-indicator glass-pill pointer-events-none absolute top-0 left-0 rounded-[var(--radius-lg)]',
  send: 'grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-ink)_12%,transparent)] text-[var(--color-ink)] hover:bg-[var(--color-hover)] disabled:cursor-not-allowed disabled:opacity-40',
  // Unread point on the glyph
  unread:
    'pointer-events-none absolute top-1.5 right-1.5 size-2.5 rounded-full bg-[var(--color-danger)]',
  // Mention bubble beside the glyph
  popup:
    'popover-enter glass-panel absolute left-full z-[60] ml-4 flex w-64 cursor-pointer flex-col gap-0.5 rounded-[var(--radius-lg)] border border-[var(--color-border)] p-3 text-left text-sm shadow-[var(--shadow-lg)]',
  bubbleTitle: 'text-xs font-bold text-[var(--color-ink-accent)]',
  bubbleBody: 'line-clamp-3 break-words',
} as const
