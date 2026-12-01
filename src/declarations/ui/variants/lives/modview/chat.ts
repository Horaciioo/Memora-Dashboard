/**
 * Chat window
 * @type {Record<string, string>}
 */

export const MODVIEW_CHAT = {
  hint: 'px-3 pt-2 text-xs font-semibold text-[var(--color-danger)]',
  root: 'lg:h-full',
  scroller: 'min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto',
  deletedText: 'text-[var(--color-ink-subtle)] line-through',
  deletedNote: 'ml-1.5 text-xs text-[var(--color-ink-subtle)] italic',
  triggerLit: 'ring-2 ring-[var(--color-pick)]',
  welcome: 'px-3 pt-3 pb-1 text-sm text-[var(--color-ink-subtle)]',
  list: 'flex flex-col py-1',
  // Variables read by every line
  size: {
    small: '[--chat-text:0.75rem]',
    normal: '[--chat-text:0.875rem]',
    large: '[--chat-text:1rem]',
  },
  gap: {
    compact: '[--chat-pad:0.0625rem]',
    normal: '[--chat-pad:0.25rem]',
    airy: '[--chat-pad:0.5rem]',
  },
  line: 'group relative px-3 py-[var(--chat-pad,0.25rem)] text-[length:var(--chat-text,0.875rem)] leading-relaxed [overflow-wrap:anywhere] transition-colors hover:bg-[var(--color-hover)]',
  // First message of a chatter, framed
  lineFirst: 'my-1 rounded-[var(--radius-sm)] border border-[var(--color-brand-600)]',
  lineLit: 'bg-[color-mix(in_oklab,var(--color-caution)_18%,transparent)]',
  firstTag: 'mb-0.5 block text-xs font-semibold text-[var(--color-brand-800)]',
  badge: 'mr-1 inline-block h-4 w-4 align-[-2px]',
  // Role then function glyphs, before the name
  emblems: 'mr-1.5 align-[-5px]',
  emblem: 'size-6 shrink-0',
  avatar: 'mr-1.5 inline-flex !h-5 !w-5 align-middle text-[0.5rem]',
  name: 'cursor-pointer font-bold hover:underline',
  deleted: 'text-[var(--color-ink-subtle)] italic',
  // Gestures, always at the start of the line
  tools: 'mr-1.5 inline-flex shrink-0 items-center gap-0.5 align-middle',
  // Gestures shown on hover
  toolsHover:
    'absolute top-0.5 right-2 hidden items-center gap-0.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-0.5 shadow-[var(--shadow-sm)] group-hover:flex group-focus-within:flex',
  // Gestures stuck to the right of the line
  toolsRight: 'float-right ml-2 inline-flex shrink-0 items-center gap-0.5 align-middle',
  tool: 'flex h-5 w-5 items-center justify-center opacity-80 hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-25',
  toolIcon: 'h-4 w-4',
  // Times a line was said, beside the name
  repeat: 'ml-1 text-xs font-bold text-[var(--color-warning)] tabular-nums',
  link: 'text-[var(--twitch-lilac)] underline underline-offset-2 hover:text-[var(--twitch-purple)]',
  emote: 'mx-0.5 inline-block h-7 w-auto max-w-none align-middle',
  mention: 'font-bold text-[var(--twitch-lilac)]',
  // Line answered, above a reply
  replyLine:
    'mb-0.5 block truncate text-xs text-[var(--color-ink-subtle)] before:mr-1 before:content-["↪"]',
  replyLineLink: 'w-full cursor-pointer text-left hover:text-[var(--color-ink)]',
  thread:
    'absolute inset-x-2 top-2 z-20 flex max-h-[70%] flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--twitch-background)] shadow-[var(--shadow-md)]',
  threadHead:
    'flex shrink-0 items-center gap-2 px-3 py-2 text-sm font-bold text-[var(--color-ink)]',
  threadBody: 'flex min-h-0 flex-col overflow-y-auto pb-2',
  threadReplies: 'ml-3 flex flex-col border-l-2 border-[var(--color-border-strong)]',
  replyBanner:
    'flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--color-hover)] px-2 py-1 text-xs text-[var(--color-ink-subtle)]',
  replyText: 'min-w-0 flex-1 truncate',
  replyClose:
    'flex h-5 w-5 shrink-0 items-center justify-center rounded-[var(--radius-sm)] hover:bg-[var(--color-hover)]',
  pinned:
    'relative z-10 m-2 flex shrink-0 flex-col gap-0.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-raised)] px-3 py-2 text-sm shadow-[var(--shadow-md)]',
  pinnedHead:
    'flex items-center gap-1.5 text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  pinnedIcon: 'h-3.5 w-3.5',
  pinnedBody: 'line-clamp-3 [overflow-wrap:anywhere]',
  pinnedBodyFolded: 'truncate',
  // Emote panel above the chat box
  emotePanel:
    'mx-3 mb-1 flex max-h-72 flex-col gap-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-2 shadow-[var(--shadow-md)]',
  emoteHead: 'flex items-center gap-2',
  emoteSearch:
    'min-w-0 flex-1 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1 text-sm outline-none focus:border-[var(--color-ink-subtle)]',
  emoteScroll: 'flex min-h-0 flex-col gap-2 overflow-y-auto',
  emoteTitle: 'text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  emoteGrid: 'flex flex-wrap gap-0.5',
  emoteCell:
    'flex size-9 items-center justify-center rounded-[var(--radius-sm)] hover:bg-[var(--color-hover)]',
  emoteLocked: 'cursor-not-allowed opacity-35 grayscale hover:bg-transparent',
  emoteImage: 'max-h-7 max-w-7 object-contain',
  emoteToggle:
    'absolute right-1 flex size-8 items-center justify-center rounded-[var(--radius-sm)] hover:bg-[var(--color-hover)] disabled:cursor-not-allowed disabled:opacity-35',
  emoteNote: 'text-xs text-[var(--color-ink-subtle)]',
  // Side margins match the composer padding
  menu: 'mx-3 mb-1 flex max-h-[28rem] flex-col overflow-y-auto rounded-[var(--radius-sm)] border-2 border-[var(--color-border)] bg-[var(--color-surface-raised)] shadow-[var(--shadow-md)]',
  menuTitle:
    'px-3 pt-2 pb-1 text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  menuItem:
    'flex w-full items-baseline gap-2 border-t border-[var(--color-border)] px-3 py-1.5 text-left text-sm first:border-t-0 hover:bg-[var(--color-hover)] disabled:cursor-not-allowed disabled:opacity-40',
  menuGroup:
    'flex items-center gap-3 bg-[var(--color-surface-raised)] px-3 py-2 text-xs font-bold tracking-wide text-[var(--color-ink-accent)] uppercase before:h-px before:flex-1 before:bg-current before:opacity-30 after:h-px after:flex-1 after:bg-current after:opacity-30',
  menuTag:
    'shrink-0 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-1.5 py-0.5 font-mono text-xs font-bold',
  menuItemOn: 'bg-[var(--color-hover)]',
  menuName: 'font-bold',
  menuHint: 'min-w-0 truncate text-xs text-[var(--color-ink-subtle)]',
  // Pills float above the composer
  pauseAnchor: 'relative z-10 h-0 shrink-0',
  resume:
    'absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full whitespace-nowrap bg-[var(--color-ink)] px-3 py-1 text-xs font-bold text-[var(--color-surface-raised)] shadow-[var(--shadow-md)]',
  // Hover pause, never in the way
  paused:
    'pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-1 text-xs font-bold text-[var(--color-ink-subtle)] shadow-[var(--shadow-sm)]',
  quick:
    'flex gap-3 border-t border-[var(--color-border)] px-3 pt-2 text-xs font-bold text-[var(--color-ink-subtle)]',
  composer: 'flex flex-col gap-2 p-3 pt-2',
  input:
    'min-w-0 flex-1 rounded-[var(--radius-sm)] border-2 border-[var(--color-border)] bg-[var(--color-surface)] py-2 pr-11 pl-3 text-sm outline-none focus:border-[var(--color-ink-subtle)] disabled:cursor-not-allowed disabled:opacity-60',
  // The emote toggle sits inside the box
  composerRow: 'relative flex items-center',
} as const

/**
 * Warning dialog
 * @type {Record<string, string>}
 */

export const MODVIEW_WARN = {
  body: 'flex flex-col gap-3',
  field: 'min-h-28 w-full',
  quote:
    'rounded-[var(--radius-md)] bg-[var(--color-surface-sunken)] px-3 py-2 text-sm text-[var(--color-ink-subtle)]',
} as const
