/**
 * Twitch and YouTube chat mocks
 * @type {Record<string, string>}
 */

export const COURSE_CHAT = {
  panel: 'overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-md)]',
  twitch: 'bg-[var(--twitch-background)] text-[var(--twitch-text)]',
  youtube: 'bg-[var(--youtube-background)] text-[var(--youtube-text)]',
  head: 'flex items-center justify-between gap-3 border-b border-[var(--color-on-media)]/10 px-4 py-2.5 text-xs font-bold tracking-wide uppercase',
  headTwitch: 'text-[var(--twitch-muted)]',
  headYoutube: 'text-[var(--youtube-muted)]',
  live: 'inline-flex items-center gap-2',
  liveMark: 'h-2 w-2 animate-pulse rounded-full bg-[var(--youtube-red)]',
  replay:
    'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2 py-1 text-xs font-bold tracking-wide uppercase transition-colors hover:bg-[var(--color-on-media)]/10 focus-visible:outline-2 focus-visible:outline-[var(--color-on-media)]',
  body: 'flex min-h-28 flex-col gap-0.5 p-2',
  // Fills the box it stands in, newest line at the bottom
  panelFill: 'flex h-full min-h-0 flex-col overflow-hidden',
  bodyFill: 'flex min-h-0 flex-1 flex-col justify-end gap-0.5 overflow-hidden p-2',
  modBadge: 'mr-1.5 inline-block size-[18px] align-middle',
  line: 'rounded-[var(--radius-sm)] px-2 py-1.5 text-body leading-snug break-words',
  lineIn: 'chat-line-in',
  flagged: 'bg-[var(--twitch-flag)]',
  flaggedYoutube: 'bg-[var(--youtube-flag)]',
  row: 'flex gap-3',
  avatar:
    'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-[var(--color-on-media)]',
  badge:
    'mr-1.5 inline-block rounded-[3px] px-1 py-px align-middle font-[family-name:var(--font-mono)] text-micro leading-none font-bold text-[var(--color-on-accent)] uppercase',
  author: 'font-bold',
  authorYoutube: 'text-[var(--youtube-muted)]',
  colon: 'text-[var(--twitch-muted)]',
  typing: 'flex items-center gap-1 px-2 py-2',
  typingDot: 'chat-dot h-1.5 w-1.5 rounded-full bg-current opacity-60',
  empty: 'px-2 py-6 text-center text-sm opacity-70',
} as const

/**
 * Voice channel animation
 * @type {Record<string, string>}
 */

export const COURSE_VOICE = {
  // Straddles the bottom right corner
  list: 'flex w-full flex-col gap-0.5 rounded-[var(--radius-xl)] bg-[var(--discord-sidebar)] p-3 text-[var(--discord-channel)] shadow-[var(--shadow-md)] lg:absolute lg:right-0 lg:bottom-0 lg:z-10 lg:w-64 lg:translate-x-[20%] lg:translate-y-[30%] lg:rotate-2',
  channel: 'replica-channel-in flex flex-col gap-0.5',
  row: 'flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2 py-1.5 font-semibold',
  rowIcon: 'h-5 w-5 shrink-0 opacity-80',
  member:
    'replica-channel-in flex items-center gap-2 rounded-[var(--radius-sm)] py-0.5 pr-2 pl-8 text-sm text-[var(--discord-text)]',
  avatar: 'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold',
} as const
