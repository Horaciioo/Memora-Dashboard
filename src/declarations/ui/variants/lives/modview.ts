import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'
import { TEAM_ROLES } from '@/declarations/modview/settings/roles'
import type { ChatTier } from '@/types/live/chat'
import type { ModActTone } from '@/types/live/actions'

/**
 * Mod View frame
 * @type {Record<string, string>}
 */

export const MODVIEW_FRAME = {
  root: 'flex min-h-0 w-full flex-col',
  // Hook read by the page shell to drop banner room and width cap
  bleed: 'modview-bleed flex-1 flex-row gap-[var(--modview-gap)]',
  embedded: 'h-[clamp(26rem,64dvh,44rem)] min-h-0 gap-3',
  bar: 'flex flex-wrap items-center gap-3 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-2 shadow-[var(--shadow-sm)]',
  channel: 'flex items-center gap-2 font-bold',
  platform: 'h-6 w-6 shrink-0',
  status:
    'flex min-w-0 flex-1 items-center gap-2 rounded-[var(--radius-lg)] bg-[var(--color-surface-sunken)] px-3 py-1.5 text-xs font-bold tracking-wide uppercase',
  livecon: 'flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase',
  liveconIcon: 'h-5 w-5',
  body: 'flex min-h-0 min-w-0 flex-1 gap-[var(--modview-gap)]',
  rail: 'hidden w-12 shrink-0 flex-col items-center gap-1.5 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] py-2 shadow-[var(--shadow-sm)] md:flex',
  railButton:
    'flex h-9 w-9 items-center justify-center rounded-[var(--radius-lg)] transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  railButtonOff: 'opacity-40 grayscale hover:opacity-100 hover:grayscale-0',
  railIcon: 'h-5 w-5',
  grid: 'grid grid-cols-1 min-h-0 flex-1 gap-3 overflow-y-auto lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,0.7fr)] lg:grid-rows-[minmax(0,1fr)] lg:overflow-hidden',
  column: 'flex min-h-0 flex-col gap-3',
  // Wrapper dropped in focus mode
  flat: 'contents',
  // Windows of a course focus
  focus: 'grid min-h-0 flex-1 auto-cols-fr gap-3 lg:grid-flow-col lg:grid-rows-[minmax(0,1fr)]',
  pair: 'grid grid-cols-1 min-h-0 flex-1 gap-3 sm:grid-cols-2',
} as const

/**
 * One window of the grid
 * @type {Record<string, string>}
 */

export const MODVIEW_WINDOW = {
  // Width ignores the content
  root: 'relative flex min-h-64 min-w-0 flex-col overflow-hidden contain-inline-size rounded-[var(--radius-sm)] bg-[var(--twitch-background)] transition-[box-shadow,transform] duration-[var(--motion-duration-panel)] lg:min-h-0',
  grow: 'flex-1',
  // Window of the workspace: the slot sizes it
  tiled: 'h-full min-h-0',
  headDraggable: 'cursor-grab active:cursor-grabbing',
  controls: 'flex shrink-0 items-center',
  control:
    'flex h-6 w-6 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  controlIcon: 'h-3.5 w-3.5',
  controlMore: 'h-[1.125rem] w-[1.125rem]',
  // Lit by a scene
  lit: 'z-20 scale-[1.01] shadow-[0_0_0_2px_var(--color-brand-600),0_0_0_8px_color-mix(in_oklab,var(--color-brand-600)_35%,transparent),var(--shadow-md)]',
  // Heading band tinted apart from the body, as on Twitch
  head: 'flex h-11 shrink-0 items-center gap-2 bg-[var(--twitch-head)] px-3',
  title: 'min-w-0 flex-1 truncate text-sm font-bold tracking-tight text-[var(--color-ink-accent)]',
  headAction:
    'rounded-[var(--radius-md)] px-2 py-1 text-xs font-bold text-[var(--color-brand-800)] transition-colors hover:bg-[var(--color-hover)]',
  body: 'min-h-0 flex-1 overflow-y-auto',
  flush: 'flex min-h-0 flex-1 flex-col',
  pad: 'p-3',
  empty: 'flex h-full flex-col items-center justify-center gap-2 p-6 text-center',
  emptyIcon: 'h-10 w-10',
  emptyTitle: 'text-sm font-bold',
  emptyBody: 'max-w-64 text-xs text-[var(--color-ink-subtle)]',
} as const

/**
 * Dim layer behind a lit window
 * @type {Record<string, string>}
 */

export const MODVIEW_SPOTLIGHT = {
  veil: 'pointer-events-none absolute inset-0 z-10 rounded-[var(--radius-xl)] bg-[var(--color-scrim)] backdrop-blur-[1.5px] transition-opacity duration-[var(--motion-duration-panel)]',
  stage: 'relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden',
} as const

/**
 * Stream window and the title under it
 * @type {Record<string, string>}
 */

export const MODVIEW_STREAM = {
  frame: 'aspect-video w-full bg-[var(--color-surface-sunken)]',
  // In the workspace the player takes the room the title leaves
  fill: 'min-h-0 w-full flex-1 bg-[var(--color-surface-sunken)]',
  embed: 'h-full w-full border-0',
  title: 'flex items-center gap-3 px-3 py-2.5',
  art: 'h-12 w-9 shrink-0 rounded-[var(--radius-md)] bg-[var(--color-surface-sunken)] object-cover',
  titleBody: 'min-w-0 flex-1',
  titleText: 'text-sm leading-snug font-semibold',
  viewers:
    'flex shrink-0 items-center gap-1.5 text-sm font-bold tabular-nums text-[var(--color-danger)]',
  viewersIcon: 'h-4 w-4',
  timers: 'flex shrink-0 items-center gap-3',
  timer: 'flex items-center gap-1.5 text-xs font-bold tabular-nums text-[var(--color-ink-subtle)]',
  timerRefresh:
    'rounded-[var(--radius-xs)] text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)]',
  timerSynced: 'text-[var(--color-success)]',
  category: 'text-xs text-[var(--color-ink-subtle)]',
  tags: 'mt-1.5 flex flex-wrap gap-1',
  tag: 'rounded-[var(--radius-xs)] border border-[var(--color-border)] px-1.5 py-0.5 text-xs font-semibold',
} as const

/**
 * Rise of a figure over the live
 * @type {Record<string, string>}
 */

export const MODVIEW_DELTA = {
  wrap: 'inline-flex shrink-0 items-center gap-0.5 self-center text-xs leading-none font-bold tabular-nums',
  glyph: 'h-3.5 w-3.5 shrink-0',
  good: 'text-[var(--color-success)]',
  bad: 'text-[var(--color-danger)]',
} as const

/**
 * Moderator actions
 * @type {Record<string, string>}
 */

export const MODVIEW_FEED = {
  // Line of the moderator followed in Focus mode
  whoFocus: 'font-bold !text-[var(--color-apple-green)]',
  focusTag:
    'ml-1.5 rounded-[var(--radius-xs)] bg-[color-mix(in_oklab,var(--color-apple-green)_62%,var(--color-surface-raised))] px-1 py-px align-middle text-[0.625rem] leading-none font-bold tracking-wide text-white uppercase',
  count: 'px-3 pt-2 text-xs font-bold text-[var(--color-ink-subtle)]',
  list: 'flex flex-col',
  // Row holding the filter of a list
  filter: 'border-b border-[var(--color-border)] px-3 py-2',
  item: 'relative flex gap-2.5 px-3 py-2.5 after:absolute after:inset-x-3 after:bottom-0 after:h-px after:bg-[color-mix(in_oklab,var(--color-ink)_22%,transparent)] last:after:hidden',
  itemPending: 'opacity-60',
  icon: 'mt-0.5 h-5 w-5 shrink-0',
  main: 'flex min-w-0 flex-1 flex-col gap-0.5 text-sm',
  target: 'w-fit font-bold underline underline-offset-2 hover:text-[var(--color-brand-800)]',
  line: 'text-[var(--color-ink-subtle)]',
  who: 'font-semibold text-[var(--color-ink)]',
  whoLink: 'cursor-pointer font-semibold text-[var(--color-ink)] hover:underline',
  quote:
    'mt-1 rounded-[var(--radius-md)] bg-[var(--color-surface-sunken)] px-2 py-1 text-xs [overflow-wrap:anywhere]',
  flagged: 'rounded-[2px] bg-[var(--twitch-flag)] px-0.5 text-inherit',
  // Own colour of a personal word, set as --tint
  tinted:
    'rounded-[2px] bg-[color-mix(in_srgb,var(--tint)_32%,transparent)] px-0.5 text-inherit underline decoration-[var(--tint)] decoration-2 underline-offset-2',
  // Text of a shared word, set as --tint
  inked: 'bg-transparent font-semibold text-[var(--tint)]',
  category: `${PROPERTY_LABEL} text-[var(--color-ink-subtle)]`,
  actions: 'mt-1.5 flex flex-wrap gap-2',
} as const

/**
 * Action verb colours
 * @type {Record<ModActTone, string>}
 */

export const MODVIEW_VERB: Record<ModActTone, string> = {
  danger: 'font-bold text-[var(--color-danger)]',
  caution: 'font-bold text-[var(--color-caution)]',
  success: 'font-bold text-[var(--color-success)]',
  info: 'font-bold text-[var(--color-info)]',
}

/**
 * Chat name colours by tier
 * @type {Record<ChatTier, string>}
 */

export const MODVIEW_TIER: Record<ChatTier, string> = {
  creator: 'gold-shimmer font-bold',
  admin: `${TEAM_ROLES.admin.tone} font-extrabold`,
  responsable: `${TEAM_ROLES.responsable.tone} font-extrabold`,
  moderator: `${TEAM_ROLES.moderator.tone} font-extrabold`,
  viewer: 'text-[var(--page-ink-subtle)]',
}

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

/**
 * Saved reasons of the sanction box: picks left, free text right
 * @type {Record<string, string>}
 */

export const MODVIEW_REASONS = {
  columns: 'flex flex-col gap-4 md:grid md:grid-cols-[17rem_minmax(0,1fr)] md:gap-5',
  picks: 'flex min-w-0 flex-col gap-2',
  head: 'text-xs font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  pick: 'flex min-h-14 w-full min-w-0 flex-col justify-center rounded-[var(--radius-md)] border border-[var(--color-border-strong)] px-3 py-2 text-left transition-colors enabled:hover:bg-[var(--color-hover)] disabled:cursor-not-allowed disabled:opacity-50',
  pickOn: 'border-[var(--color-ink)] bg-[var(--color-hover)]',
  pickTitle: 'flex w-full min-w-0 items-center gap-2 text-sm font-bold',
  pickName: 'min-w-0 truncate',
  pickText: 'w-full truncate text-caption text-[var(--color-ink-subtle)]',
  last: 'md:mt-auto',
  empty: 'text-sm text-[var(--color-ink-subtle)] italic',
  write: 'flex min-w-0 flex-col gap-3',
  menus: 'flex flex-col gap-2',
  // Takes the height left by the picks
  field: 'min-h-32 w-full md:min-h-48 md:flex-1',
  star: 'h-5 w-5',
} as const

/**
 * Chat modes menu
 * @type {Record<string, string>}
 */

export const MODVIEW_MODES = {
  trigger:
    'flex items-center gap-1.5 rounded-[var(--radius-md)] px-2 py-1 text-xs font-bold transition-colors hover:bg-[var(--color-hover)]',
  triggerIcon: 'h-4 w-4',
  panel:
    "absolute top-12 right-2 z-30 flex w-72 max-w-[calc(100vw-1.5rem)] flex-col gap-1 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-2 shadow-[var(--shadow-md)] before:absolute before:-top-1.5 before:left-[var(--arrow-x,90%)] before:h-3 before:w-3 before:-translate-x-1/2 before:rotate-45 before:border-t before:border-l before:border-[var(--color-border)] before:bg-[var(--color-surface-raised)] before:content-['']",
  row: 'flex w-full items-center gap-3 rounded-[var(--radius-sm)] px-2 py-2 text-left text-sm transition-colors hover:bg-[var(--color-hover)] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-transparent',
  // Option a scene is setting
  rowLit: 'bg-[var(--color-brand-soft)] ring-2 ring-[var(--color-pick)]',
  rowIcon: 'h-5 w-5 shrink-0',
  section: 'px-2 pt-2 text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  rowLabel: 'min-w-0 flex-1 font-semibold',
  reason: 'px-2 pb-1 text-xs text-[var(--color-ink-subtle)]',
} as const

/**
 * Terms drawer
 * @type {Record<string, string>}
 */

export const MODVIEW_TERMS = {
  form: 'flex items-center gap-2',
  list: 'flex flex-wrap gap-1.5',
  hint: 'text-sm text-[var(--color-ink-subtle)]',
  // One small box per word, as the course boxes
  item: 'inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border)] card-surface py-0.5 pr-0.5 pl-2.5 text-sm shadow-[var(--shadow-sm)]',
  word: 'min-w-0 truncate font-medium',
  tools: 'flex shrink-0 items-center gap-1.5',
  remove:
    'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[var(--color-ink-subtle)] hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  removeIcon: 'h-3 w-3',
} as const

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

/**
 * Viewer card
 * @type {Record<string, string>}
 */

export const MODVIEW_USER = {
  panel:
    'course-pop absolute inset-y-0 right-0 z-40 flex w-full max-w-sm flex-col overflow-hidden rounded-[var(--radius-sm)] bg-[var(--twitch-background)] shadow-[var(--shadow-md)]',
  // Takes the column of the sanctions and the watch list, never the chat
  docked:
    'relative flex min-h-0 shrink-0 flex-col overflow-hidden rounded-[var(--radius-sm)] bg-[var(--twitch-background)] transition-[width] duration-300 ease-out motion-reduce:transition-none',
  close: 'absolute top-2 right-2',
  head: 'relative isolate flex min-h-28 flex-col items-center justify-end gap-1.5 overflow-hidden px-4 pt-4 pb-3 text-center',
  // Channel banner behind the identity, faded into the card
  banner:
    'absolute inset-0 -z-10 h-full w-full object-cover opacity-60 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]',
  portrait: '!h-14 !w-14 shrink-0 ring-2 ring-[var(--twitch-background)]',
  identity: 'relative z-10 flex max-w-full items-center justify-center gap-3',
  identityLink: 'transition-opacity hover:opacity-80',
  name: 'min-w-0 truncate text-2xl font-bold tracking-tight',
  watch: 'mt-1',
  tabs: 'relative mt-4 flex flex-nowrap items-center justify-center gap-0.5 px-2 pb-3',
  // Box gliding under the open tab
  tabBox:
    'pointer-events-none absolute top-0 left-0 rounded-full bg-[var(--twitch-head)] opacity-0',
  tab: 'relative rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap text-[var(--twitch-muted)] transition-colors hover:text-[var(--color-ink)]',
  tabOn: 'text-[var(--color-ink)]',
  // Bold button version, for the lists inside the box
  buttons: 'relative grid auto-cols-fr grid-flow-col gap-2 px-3 pb-3',
  buttonBox:
    'pointer-events-none absolute top-0 left-0 rounded-[var(--radius-md)] bg-[color-mix(in_oklab,var(--color-ink-accent)_30%,transparent)] opacity-0',
  button:
    'relative rounded-[var(--radius-md)] bg-[color-mix(in_oklab,var(--color-ink)_8%,transparent)] px-3 py-2 text-sm font-bold text-[var(--twitch-muted)] transition-colors hover:text-[var(--color-ink)]',
  stats:
    'mx-4 mb-8 grid auto-cols-fr grid-flow-col divide-x divide-[color-mix(in_oklab,var(--color-ink)_22%,transparent)] rounded-[var(--radius-md)] bg-[var(--twitch-head)] py-3',
  stat: 'flex min-w-0 items-center justify-center gap-3 px-2',
  statIcon: 'h-6 w-6',
  statValue: 'text-2xl leading-none font-bold tabular-nums',
  body: 'flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-4',
  section: 'flex flex-col gap-8',
  label: 'text-xs font-bold tracking-wide text-[var(--color-ink-accent)] uppercase',
  messages:
    'flex max-h-60 flex-col overflow-y-auto rounded-[var(--radius-md)] bg-[var(--twitch-head)] px-3 py-1',
  message:
    'relative py-2 text-sm leading-snug break-words after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[color-mix(in_oklab,var(--color-ink)_22%,transparent)] last:after:hidden',
  empty: 'text-xs text-[var(--twitch-muted)] italic',
  comment:
    'min-h-24 w-full resize-none rounded-[var(--radius-md)] bg-[var(--twitch-head)] px-3 py-2 text-sm outline-none placeholder:text-[var(--twitch-muted)] focus:ring-2 focus:ring-[var(--color-pick)] disabled:opacity-50',
  commentHead: 'flex items-baseline justify-between gap-2',
  commentAuthor: 'text-sm font-bold text-[var(--color-ink-accent)]',
  commentDate: 'shrink-0 text-xs text-[var(--twitch-muted)]',
  commentBody: 'text-sm break-words whitespace-pre-wrap',
  group: 'flex flex-col gap-3',
  groupHead:
    'flex items-center justify-center gap-1.5 text-xs font-bold text-[var(--twitch-muted)]',
  groupIcon: 'h-4 w-4',
  presets: 'grid grid-cols-3 gap-2',
  presetWide: 'col-span-3',
  preset:
    'rounded-[var(--radius-md)] bg-[var(--twitch-head)] py-2.5 text-center text-xs font-bold transition-colors hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-40',
  actions: 'grid grid-cols-2 gap-2',
  // Base measure: preset tile
  measure:
    'rounded-[var(--radius-md)] px-2 py-2.5 text-center text-xs font-bold transition-colors hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-40',
  measureOn: 'bg-[var(--color-pick)]',
  measureNeutral: 'bg-[var(--twitch-head)]',
  // Warning tile: blue, full width
  measureWarn:
    'col-span-2 bg-[color-mix(in_oklab,var(--color-info)_40%,var(--twitch-head))] text-[var(--color-ink)] hover:brightness-110',
  actionWide: 'col-span-2',
  lock: 'text-xs text-[var(--twitch-muted)]',
  // Situation: figures and gestures scroll above, the lists take the rest
  situation: 'flex flex-1 flex-col',
  // Metrics and open tab scroll together
  scroll: 'flex min-h-0 flex-1 flex-col overflow-y-auto',
  gestures: 'flex flex-col gap-8 px-4 pb-8',
  statRow: 'flex items-center justify-center gap-1.5',
  banBox:
    'rounded-[var(--radius-md)] bg-[color-mix(in_oklab,var(--color-danger)_16%,var(--twitch-head))] px-3 py-2.5 text-sm leading-snug font-semibold',
  listsTitle:
    'mx-4 mb-3 flex items-center justify-center text-xs font-bold text-[var(--twitch-muted)]',
  lists:
    'mx-4 mb-8 flex min-h-64 flex-1 flex-col overflow-hidden rounded-[var(--radius-md)] bg-[var(--twitch-head)] pt-3',
  listBody: 'min-h-0 flex-1 overflow-y-auto px-4 py-2',
  dayHead:
    'sticky top-0 z-10 -mx-4 mt-4 mb-1 flex items-center gap-3 bg-[var(--twitch-head)] px-4 py-2 text-xs font-bold tracking-wide text-[var(--color-ink-accent)] uppercase before:h-px before:flex-1 before:bg-current before:opacity-30 after:h-px after:flex-1 after:bg-current after:opacity-30 first:mt-0',
  line: 'flex items-start gap-2 py-1 text-sm leading-snug break-words',
  lineRemoved: 'opacity-50',
  // Hour on the left, aligned with the first row of text
  lineTime:
    'shrink-0 pt-px font-[family-name:var(--font-mono)] text-micro text-[var(--twitch-muted)] tabular-nums',
  // Sanction among the messages, tinted by its kind
  lineSanction: 'font-bold',
  // Kind without a tint of its own
  lineSanctionPlain: 'text-[var(--color-ink)]',
  lineHold: 'text-[var(--color-ink-accent)]',
  // Moderator portrait beside their gesture
  face: 'align-middle',
  faceTarget: 'inline-flex rounded-full',
  lineFace: '-my-1 ml-2',
  lineTag: 'ml-1.5 text-xs font-bold text-[var(--twitch-muted)]',
  more: 'mx-auto my-2 block text-xs font-bold text-[var(--color-ink-accent)] hover:underline',
  note: 'pb-2 text-xs text-[var(--twitch-muted)]',
  sanction:
    'relative flex flex-col gap-1 py-3 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[color-mix(in_oklab,var(--color-ink)_14%,transparent)] last:after:hidden',
  sanctionHead: 'flex items-baseline justify-between gap-3',
  sanctionBy: 'flex shrink-0 items-center gap-2',
  sanctionDate: 'shrink-0 text-xs font-bold tabular-nums text-[var(--twitch-muted)]',
  sanctionTag: 'min-w-0 text-sm font-bold',
  sanctionReason: 'text-sm leading-snug break-words',
  sanctionLink: 'w-fit text-left text-xs font-bold text-[var(--color-ink-accent)] hover:underline',
  sanctionQuote:
    'rounded-[var(--radius-sm)] bg-[color-mix(in_oklab,var(--color-ink)_8%,transparent)] px-2.5 py-1.5 text-sm break-words',
  notes: 'flex flex-1 flex-col gap-4 p-4',
} as const

/**
 * Sanctions panel at hand
 * @type {Record<string, string>}
 */

export const MODVIEW_SANCTIONS = {
  // Two boxes: sanctions, then Surveillance
  column: 'flex min-h-0 w-full shrink-0 flex-col lg:w-[var(--modview-side,18rem)]',
  root: 'flex min-h-0 flex-col overflow-hidden rounded-[var(--radius-sm)] bg-[var(--twitch-background)]',
  toggle:
    'bg-[var(--twitch-head)] px-3 py-2 text-sm font-bold tracking-tight text-[var(--color-ink-accent)]',
  body: 'min-h-0 flex-1 overflow-y-auto p-3',
  // Offences above, sanctions history below
  top: 'min-h-0 flex-1 overflow-y-auto p-3',
  bottom: 'flex min-h-0 flex-col',
  bottomTitle:
    'bg-[var(--twitch-head)] px-3 py-2 text-sm font-bold tracking-tight text-[var(--color-ink-accent)]',
  bottomBody: 'flex min-h-0 flex-1 flex-col overflow-y-auto',
  suggestion: 'my-3 flex flex-col gap-3',
  level: 'mb-3 flex items-center gap-2 text-xs font-bold tracking-wide uppercase',
  group: 'mb-4 flex flex-col gap-1.5',
  groupTitle: `${PROPERTY_LABEL} text-[var(--accent)]`,
  offense:
    'relative flex w-full flex-col gap-1 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] px-3 py-2 pl-4 text-left transition-colors hover:border-[var(--color-border-strong)]',
  offenseOpen: 'border-[var(--color-brand-600)]',
  offenseRule: 'absolute inset-y-0 left-0 w-1 bg-[var(--accent)]',
  offenseName: 'text-sm font-bold tracking-tight',
  measures: 'flex flex-wrap gap-1',
  measure: 'rounded-[var(--radius-sm)] px-1.5 py-0.5 text-micro font-bold',
  detail: 'flex flex-col gap-2 px-1 pt-2 pb-1',
  condition: 'text-xs text-[var(--color-ink-subtle)]',
  apply: 'w-full',
  hint: 'text-xs text-[var(--color-ink-subtle)] italic',
  empty: 'text-sm text-[var(--color-ink-subtle)] italic',
  // Second version: centred level, search, glyph tabs, then text boxes
  head: 'mb-3 flex items-center gap-2',
  headGlyph: 'size-7 shrink-0',
  search:
    'min-w-0 flex-1 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-sm outline-none focus:border-[var(--color-ink-subtle)]',
  list: 'flex flex-col gap-2',
  title:
    'w-full cursor-pointer rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-2 text-left text-sm font-bold transition-colors hover:bg-[color-mix(in_oklab,var(--color-ink)_10%,var(--color-surface-raised))]',
  titleOn: 'bg-[color-mix(in_oklab,var(--color-ink)_16%,var(--color-surface-raised))]',
  rail: 'surface-enter flex min-h-0 w-72 shrink-0 flex-col gap-2 overflow-y-auto rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-3 shadow-[var(--shadow-md)]',
  railHead: 'flex items-start justify-between gap-2',
  rung: 'text-xs text-[var(--color-ink-subtle)]',
  rungDone: 'text-xs text-[var(--color-ink-subtle)] line-through opacity-60',
  rungNext: 'text-xs font-bold text-[var(--color-ink)]',
  actions: 'flex flex-wrap gap-1.5 pt-1',
} as const

// Share the offences keep when the history is dragged
export const MODVIEW_SANCTIONS_SPLIT = { min: 0.2, max: 0.8 } as const

// Side column in px: starts as w-72, stretched or narrowed by hand between min and max
export const MODVIEW_SIDE_WIDTH = { start: 288, min: 208, max: 640 } as const

/**
 * Preview page around the Mod View
 * @type {Record<string, string>}
 */

export const MODVIEW_PREVIEW = {
  root: 'flex min-h-0 w-full flex-1 flex-col gap-2',
  toolbar: 'flex flex-wrap items-center justify-center gap-3',
} as const

/**
 * Workspace holding the windows: columns, handles, drop marks
 * @type {Record<string, string>}
 */

export const MODVIEW_WORKSPACE = {
  root: 'flex min-h-0 min-w-0 flex-1',
  column: 'flex min-h-0 min-w-0 flex-col',
  away: 'hidden',
  // Handle between the stage and the right column, lent from the gap already there
  sideHandle: 'relative z-10 hidden w-0 -mx-[calc(var(--modview-gap)/2)] lg:block',
  sideHandleGrip: 'absolute inset-y-0 left-1/2 flex -translate-x-1/2',
  row: 'flex min-h-0 min-w-0 gap-[var(--modview-gap)]',
  slot: 'relative flex min-h-0 min-w-0 flex-col',
  // Handles between two columns or two windows
  columnHandle:
    'group relative z-10 w-[var(--modview-gap)] shrink-0 cursor-col-resize touch-none outline-none focus-visible:bg-[var(--color-focus-halo)]',
  rowHandle:
    'group relative z-10 h-[var(--modview-gap)] shrink-0 cursor-row-resize touch-none outline-none focus-visible:bg-[var(--color-focus-halo)]',
  columnGrip:
    'absolute inset-y-6 left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-transparent transition-colors group-hover:bg-[var(--color-brand-400)] group-active:bg-[var(--color-brand-600)]',
  rowGrip:
    'absolute inset-x-6 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-transparent transition-colors group-hover:bg-[var(--color-brand-400)] group-active:bg-[var(--color-brand-600)]',
  // Where a dragged window would land
  dropLeft:
    'pointer-events-none absolute inset-y-0 left-0 z-40 w-1.5 rounded-full bg-[var(--color-brand-600)]',
  dropRight:
    'pointer-events-none absolute inset-y-0 right-0 z-40 w-1.5 rounded-full bg-[var(--color-brand-600)]',
  dropTop:
    'pointer-events-none absolute inset-x-0 top-0 z-40 h-1.5 rounded-full bg-[var(--color-brand-600)]',
  dropBottom:
    'pointer-events-none absolute inset-x-0 bottom-0 z-40 h-1.5 rounded-full bg-[var(--color-brand-600)]',
  dragging: 'opacity-50',
} as const

/**
 * Icon column on the left of a Mod View, bare on the page
 * @type {Record<string, string>}
 */

export const MODVIEW_SIDEBAR = {
  root: 'relative z-30 flex w-11 shrink-0 flex-col items-center justify-between py-1',
  end: 'flex size-10 cursor-pointer items-center justify-center rounded-[var(--radius-lg)] transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
  divider: 'h-px w-6 bg-[var(--color-border)]',
  creator: 'flex size-10 items-center justify-center',
  creatorPicker: 'relative flex size-10 flex-col items-center',
  creatorButton:
    'flex size-10 items-center justify-center rounded-full transition-[transform,box-shadow] hover:scale-105 hover:shadow-[var(--shadow-sm)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  creatorChoices:
    'creator-stack-enter absolute top-full z-20 mt-2 flex flex-col gap-2 rounded-full border border-[var(--color-border)] card-surface p-1.5 shadow-[var(--shadow-md)]',
  creatorChoice:
    'flex size-10 items-center justify-center rounded-full transition-[transform,filter] hover:scale-105 focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  creatorChoiceInactive: 'grayscale opacity-40 hover:opacity-70',
  // Leave dialog: two full width choices split by a line
  leaveChoices: 'grid w-full grid-cols-1 gap-3 sm:grid-cols-3',
  leaveButton: 'w-full min-w-0',
  stack: 'flex flex-col items-center gap-3',
  group: 'relative flex flex-col items-center gap-1',
  button:
    'flex size-10 cursor-pointer items-center justify-center rounded-[var(--radius-lg)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
  buttonOpen: 'bg-[var(--color-hover)]',
  icon: 'size-5',
  panel:
    'popover-enter glass-panel absolute left-full z-[60] ml-4 flex max-h-[70dvh] flex-col gap-1 overflow-y-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] p-2 text-sm shadow-[var(--shadow-lg)]',
  // Centred on its glyph, the arrow points at it
  // Room for a list with its own controls
  panelNormal: 'w-72',
  panelWide: 'w-[26rem] !max-h-[55dvh]',
  panelTop: 'top-1/2 -translate-y-1/2',
  panelBottom: 'top-1/2 -translate-y-1/2',
  arrow:
    'glass-panel pointer-events-none absolute top-1/2 left-full z-[60] ml-2 h-3.5 w-2 -translate-y-1/2 border-0 [clip-path:polygon(100%_0,0_50%,100%_100%)]',
  subtitle: 'px-2.5 pb-1 text-xs text-[var(--color-ink-subtle)]',
  titleRow: 'flex items-center justify-between gap-2 px-1.5 pt-1 pb-2',
  // Glyph on a soft tile, then the name in bold
  titleHead: 'flex min-w-0 items-center gap-2.5',
  titleTile:
    'flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-selection)] text-[var(--color-on-selection)]',
  titleIcon: 'size-[1.125rem]',
  title: 'min-w-0 truncate text-base font-bold tracking-tight text-[var(--color-ink)]',
} as const

/**
 * Page holding a Mod View
 * @type {Record<string, string>}
 */

export const MODVIEW_PAGE = {
  // Named for screen readers
  title: 'sr-only',
  // Fills the screen under the shell padding
  wrapper: 'flex min-h-0 w-full flex-1 flex-col gap-2',
  // Live that cannot be entered yet or any more
  closed: 'mx-auto my-auto flex max-w-md flex-col items-center gap-3 text-center',
  closedTitle: 'text-xl font-bold tracking-tight',
  closedBody: 'text-sm text-[var(--color-ink-subtle)]',
} as const

/**
 * History view standing where the connected list was
 * @type {Record<string, string>}
 */

export const MODVIEW_HISTORY = {
  empty: 'text-xs text-[var(--color-ink-subtle)] italic',
  viewer:
    'flex flex-col gap-1 rounded-[var(--radius-lg)] border border-[var(--color-border)] px-3 py-2',
  viewerHead: 'flex flex-wrap items-center gap-2',
  name: 'text-sm font-bold hover:underline',
  line: 'text-xs text-[var(--color-ink-subtle)]',
  propose: 'self-start',
  past: 'flex flex-col gap-0.5 border-t border-[var(--color-border)] pt-1.5',
  tag: 'text-micro font-bold tracking-wide uppercase',
  tagPanel: 'text-[var(--color-success)]',
  tagOff: 'text-[var(--color-caution)]',
} as const

/**
 * Inspect Mod card and Focus banner
 * @type {Record<string, string>}
 */

export const MODVIEW_INSPECT = {
  body: 'flex flex-col gap-4 p-3',
  hint: 'text-xs text-[var(--twitch-muted)]',
  team: 'flex flex-col rounded-[var(--radius-md)] bg-[var(--twitch-head)] px-1 py-1',
  item: 'relative after:absolute after:inset-x-3 after:bottom-0 after:h-px after:bg-[color-mix(in_oklab,var(--color-ink)_22%,transparent)] last:after:hidden',
  pick: 'flex w-full cursor-pointer items-center gap-3 rounded-[var(--radius-md)] px-2 py-2 text-left transition-colors hover:bg-[color-mix(in_oklab,var(--color-ink)_14%,transparent)] focus-visible:bg-[color-mix(in_oklab,var(--color-ink)_14%,transparent)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  pickName: 'min-w-0 flex-1 truncate text-sm font-semibold',
  pickIcon: 'h-4 w-4 shrink-0 text-[var(--twitch-muted)]',
  head: 'relative flex flex-col items-center gap-1.5 pt-1 text-center',
  back: 'absolute top-0 left-0',
  name: 'max-w-full truncate text-xl font-bold tracking-tight',
  stats:
    'grid auto-cols-fr grid-flow-col divide-x divide-[color-mix(in_oklab,var(--color-ink)_22%,transparent)] rounded-[var(--radius-md)] bg-[var(--twitch-head)] py-3',
  stat: 'flex min-w-0 flex-col items-center gap-1 px-2 text-center',
  statIcon: 'h-6 w-6',
  statValue: 'text-sm leading-tight font-bold tabular-nums',
  section: 'flex flex-col gap-2',
  label: 'text-xs font-bold tracking-wide text-[var(--color-ink-accent)] uppercase',
  target: 'text-sm font-bold uppercase',
  empty: 'text-xs text-[var(--twitch-muted)] italic',
  warn: 'text-xs font-semibold text-[var(--color-danger)]',
  frame: 'focus-frame pointer-events-none fixed inset-0 z-[70]',
  svg: 'absolute inset-0 size-full overflow-visible',
  glow: 'focus-glow absolute inset-0',
  dock: 'fixed right-4 bottom-4 z-[71] cursor-grab touch-none select-none active:cursor-grabbing',
  box: 'focus-float flex flex-col gap-0.5 rounded-[var(--radius-lg)] bg-gradient-to-br from-[var(--focus-tone)] to-[var(--focus-tone-soft)] px-5 py-2.5 text-white shadow-[0_18px_28px_-6px_color-mix(in_srgb,var(--focus-tone)_45%,transparent),0_6px_10px_-2px_rgb(0_0_0/0.3)] [text-shadow:0_1px_2px_rgb(0_0_0/0.25)]',
  boxTitle: 'text-sm font-bold',
  boxToggle: 'flex cursor-pointer items-center gap-1.5 text-xs font-medium',
} as const
