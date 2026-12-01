import { LIFT, PANEL } from '@/declarations/ui/variants/games/play/shared'

/**
 * Lobby chat bubble stuck to the right edge, vertically centred
 * @type {Record<string, string>}
 */

export const PLAY_CHAT_BUBBLE = {
  open: 'play-side-in mt-4 flex min-h-80 w-full flex-col lg:fixed lg:top-[var(--play-lobby-top)] lg:right-0 lg:z-40 lg:mt-0 lg:h-[var(--play-lobby-h)] lg:w-[var(--play-side-open)]',
  folding: 'play-side-out',
  // Centred over the chat box, desktop only
  above: 'absolute bottom-full left-0 mb-3 flex w-full justify-center max-lg:hidden',
  closed:
    'play-glass play-pop fixed top-1/2 right-0 z-40 grid size-14 -translate-y-1/2 place-items-center rounded-l-full text-[var(--play-ink)] hover:text-[var(--play-gold-ink)]',
  icon: 'size-6',
} as const

/**
 * Discord-like chat of a game, plain text
 * @type {Record<string, string>}
 */

export const PLAY_CHAT_UI = {
  panel: `${PANEL} ${LIFT} flex h-full flex-col overflow-hidden lg:rounded-r-none`,
  // Laid over a table: last lines only, no head, no scroll
  panelHud: 'flex max-h-80 flex-col justify-end',
  // Five lines tall from the start, the card never grows
  listHud: 'flex min-h-[10.75rem] flex-col justify-end gap-0.5 overflow-hidden px-2 py-2',
  // Same gap on every side, pill inside the rounded block
  composerHud: 'relative flex items-center gap-2 p-2',
  // One line per message: author then text, cut with an ellipsis
  lineHud: 'items-center gap-2 overflow-hidden py-1! text-sm whitespace-nowrap',
  bodyHud: 'flex-row items-baseline gap-2 overflow-hidden',
  textHud: 'min-w-0 truncate whitespace-nowrap',
  inviteHud: 'size-9 rounded-full!',
  inputHud: 'rounded-full! px-4! py-2!',
  // Inside the session side column: takes the room left under the players
  panelSide: `${PANEL} ${LIFT} flex min-h-0 flex-1 flex-col overflow-hidden max-lg:h-[28rem] lg:rounded-r-none`,
  head: 'flex items-center justify-between gap-3 border-b border-[var(--play-line)] px-4 py-3',
  title: 'text-sm font-extrabold tracking-wide uppercase',
  // Feed, Chat, Tout as one segmented key
  tabs: 'flex flex-1 items-center gap-1 rounded-xl bg-[var(--play-chip)] p-1',
  tab: 'flex-1 rounded-lg px-2 py-1.5 text-xs font-extrabold tracking-wide text-[var(--play-ink-soft)] uppercase transition-colors hover:text-[var(--play-ink)]',
  tabOn: 'bg-[var(--play-panel-strong)] text-[var(--play-ink)] shadow-[var(--shadow-sm)]',
  // Who is there, one compact row
  people: 'flex items-center gap-3 border-b border-[var(--play-line)] px-4 py-2.5',
  peopleGroup: 'flex min-w-0 items-center gap-2',
  peopleLabel: 'text-micro font-extrabold tracking-widest text-[var(--play-ink-faint)] uppercase',
  peopleStack: 'flex min-w-0 items-center -space-x-2',
  peopleFace: 'rounded-[13%]! ring-2 ring-[var(--play-ring)]',
  peopleAway: 'opacity-40 grayscale',
  peopleSplit: 'h-5 w-px shrink-0 bg-[var(--play-line)]',
  list: 'flex flex-1 flex-col overflow-y-auto px-2 py-3',
  empty: 'm-auto px-6 text-center text-sm italic text-[var(--play-ink-faint)]',
  message: 'flex gap-3 rounded-lg px-2 pt-2 pb-0.5 hover:bg-[var(--play-chip)]',
  event: 'flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-[var(--play-ink-soft)]',
  eventName: 'font-extrabold text-[var(--play-ink)]',
  eventVerb: 'font-bold',
  follow: 'rounded-lg py-0.5 pr-2 pl-[2.75rem] hover:bg-[var(--play-chip)]',
  body: 'flex min-w-0 flex-col',
  meta: 'flex items-baseline gap-2',
  author: 'truncate text-sm font-extrabold',
  time: 'text-micro font-semibold tabular-nums text-[var(--play-ink-faint)]',
  text: 'text-sm break-words whitespace-pre-wrap text-[var(--play-ink)]',
  composer: 'relative flex items-end gap-2 border-t border-[var(--play-line)] p-3',
  invite:
    'grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--play-chip)] text-[var(--play-ink-soft)] transition-colors hover:bg-[var(--play-key)] hover:text-[var(--play-key-ink)]',
  inviteOn: 'bg-[var(--play-key)] text-[var(--play-key-ink)]',
  inviteIcon: 'size-5',
  input:
    'block max-h-32 min-h-11 w-full resize-none rounded-xl bg-[var(--play-chip)] px-3 py-2.5 text-sm text-[var(--play-ink)] placeholder:text-[var(--play-ink-faint)] focus:outline-none',
} as const

/**
 * Verb colour of a chat event, by kind
 * @type {Record<string, string>}
 */

export const PLAY_CHAT_VERBS: Record<string, string> = {
  JOINED: 'text-[var(--play-golf-glow)]',
  LEFT: 'text-[var(--play-bomb-glow)]',
  KICKED: 'text-[var(--play-heart)]',
  REQUESTED: 'text-[var(--play-golf-glow)]',
}

/**
 * Verb colour of a game feed line, by kind
 * @type {Record<string, string>}
 */

export const PLAY_FEED_VERBS: Record<string, string> = {
  WORD: 'text-[var(--play-blue-ink)]',
  BLAST: 'text-[var(--play-heart)]',
  LIFE: 'text-[var(--play-gold-ink)]',
  finished: 'text-[var(--play-blue-ink)]',
  stopped: 'text-[var(--play-heart)]',
  HOLED: 'text-[var(--play-golf-glow)]',
  ACE: 'text-[var(--play-gold-ink)]',
  POWER: 'text-[var(--play-blue-ink)]',
  FALL: 'text-[var(--play-heart)]',
  CAPTURE: 'text-[var(--play-heart)]',
  EXIT: 'text-[var(--play-blue-ink)]',
  HOME: 'text-[var(--play-gold-ink)]',
  SKIP: 'text-[var(--play-blue-ink)]',
  PENALTY: 'text-[var(--play-heart)]',
  FINISH: 'text-[var(--play-gold-ink)]',
  HIT: 'text-[var(--play-naval-fire)]',
  MISS: 'text-[var(--play-blue-ink)]',
  SUNK: 'text-[var(--play-heart)]',
  DISTANCE: 'text-[var(--play-blue-ink)]',
  GREEN: 'text-[var(--play-blue-ink)]',
  ATTACK: 'text-[var(--play-heart)]',
  REMEDY: 'text-[var(--play-blue-ink)]',
  IMMUNITY: 'text-[var(--play-gold-ink)]',
  CLEANUP: 'text-[var(--play-gold-ink)]',
  GOOD_DRAW: 'text-[var(--play-gold-ink)]',
  MYSTERY: 'text-[var(--play-heart)]',
  REVEAL: 'text-[var(--play-gold-ink)]',
  DISCARD: 'text-[var(--play-ink-faint)]',
  TIMEOUT: 'text-[var(--play-heart)]',
  SHUFFLE: 'text-[var(--play-ink-faint)]',
  // Concordat: red strikes, green binds, teal trades, purple scouts, gold takes
  capitalTaken: 'text-[var(--concordat-alarm)]',
  eliminated: 'text-[var(--concordat-alarm)]',
  betrayal: 'text-[var(--concordat-alarm)]',
  broken: 'text-[var(--concordat-ask)]',
  landed: 'text-[var(--concordat-alarm)]',
  landedFree: 'text-[var(--concordat-alarm)]',
  launched: 'text-[var(--concordat-alarm)]',
  impact: 'text-[var(--concordat-alarm)]',
  sortie: 'text-[var(--concordat-alarm)]',
  warshipSunk: 'text-[var(--concordat-alarm)]',
  shotDown: 'text-[var(--concordat-alarm)]',
  threat: 'text-[var(--concordat-alarm)]',
  treaty: 'text-[var(--concordat-ok)]',
  captured: 'text-[var(--concordat-brass)]',
  researched: 'text-[var(--concordat-trade)]',
  built: 'text-[var(--concordat-trade)]',
  domination: 'text-[var(--concordat-brass)]',
}
