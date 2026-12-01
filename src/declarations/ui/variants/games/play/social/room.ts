import { LIFT, PANEL } from '@/declarations/ui/variants/games/play/shared'

/**
 * Lobby page: logo, the players in the middle, the chat on the right
 * @type {Record<string, string>}
 */

export const PLAY_ROOM = {
  // Lobby: header row, then the box centred in what is left
  main: 'relative flex min-w-0 flex-col gap-4 lg:fixed lg:top-[var(--play-lobby-top)] lg:left-0 lg:h-[var(--play-lobby-h)] lg:right-[var(--play-side-open)] lg:px-8',
  head: 'flex flex-col items-center gap-3 md:flex-row md:items-start md:justify-between md:gap-4',
  center: 'min-h-0 lg:flex lg:flex-1 lg:justify-center',
  logo: 'size-20 sm:size-32 md:ml-12 xl:ml-8 lg:max-xl:hidden xl:absolute xl:top-0 xl:left-8',
  watch: 'flex flex-wrap items-center gap-3 rounded-2xl bg-[var(--play-chip)] px-4 py-2',
  watchLabel: 'text-xs font-extrabold tracking-wider text-[var(--play-ink)] uppercase',
  watchFaces: 'flex items-center gap-1.5',
  watchAway: 'opacity-40 grayscale',
  lost: 'fixed top-3 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[var(--play-panel-strong)] px-4 py-1.5 text-xs font-bold text-[var(--play-ink-soft)] shadow-lg',
  back: 'inline-flex shrink-0 items-center gap-1.5 text-xs font-extrabold tracking-wider text-[var(--play-ink-soft)] uppercase hover:text-[var(--play-ink)]',
  // Players and gestures, centred
  middle:
    'mx-auto flex w-full max-w-2xl flex-col items-center gap-4 sm:gap-6 lg:h-full lg:min-h-0 lg:gap-4',
  // Title block: label, waiting line, one sentence
  lobbyHead: 'flex flex-col items-center gap-2 text-center',
  lobbyTitle:
    'text-2xl font-extrabold tracking-tight text-balance text-[var(--play-ink)] sm:text-4xl',
  lobbySub: 'text-sm font-semibold text-balance text-[var(--play-ink-soft)] sm:text-base',
  // Line under the title: access and rules
  summary:
    'flex w-full items-center justify-between gap-2 text-sm font-bold text-[var(--play-ink-soft)]',
  summaryLink:
    'rounded-xl bg-[var(--play-chip)] px-3 py-1.5 font-extrabold text-[var(--play-ink)] transition-colors hover:bg-[var(--play-panel-strong)] focus-visible:outline-3 focus-visible:outline-[var(--play-key)] disabled:cursor-default disabled:hover:bg-[var(--play-chip)]',
  summaryEnd: 'ml-auto',
  // The table: one card per seat, three across on a phone so the room never scrolls
  table:
    'grid w-full grid-cols-3 justify-center gap-2 py-1 sm:grid-cols-[repeat(var(--cols),9rem)] sm:gap-3 md:gap-4',
  seat: `play-seat ${PANEL} relative flex min-w-0 flex-col items-center gap-1 px-1.5 pt-5 pb-3 text-center sm:gap-1.5 sm:px-2 sm:pt-6 sm:pb-4 transition-[opacity,box-shadow] duration-300 rounded-3xl`,
  seatReady: 'shadow-[var(--shadow-md)]',
  seatIdle: 'opacity-75',
  seatMine: 'ring-2 ring-[var(--play-key)]',
  seatOff: 'opacity-40',
  seatAvatar: 'relative',
  seatCrown: 'absolute -top-4 left-1/2 size-5 -translate-x-1/2 text-[var(--play-gold)]',
  seatBadgeIcon: 'size-3',
  seatName: 'w-full truncate text-sm font-extrabold',
  seatRole: 'text-micro font-extrabold tracking-wider text-[var(--play-gold-ink)] uppercase',
  seatState:
    'play-rise-item inline-flex items-center gap-1 text-xs font-extrabold tracking-wider text-[var(--play-ink)] uppercase',
  seatStateIdle: 'text-[var(--play-ink-faint)]',
  seatKick:
    'absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full text-[var(--play-ink-faint)] transition-colors hover:bg-[var(--play-chip)] hover:text-[var(--play-ink)]',
  seatKickIcon: 'size-3.5',
  seatAction: 'mt-1.5 w-full',
  // Empty seat, one tap opens the picker
  slot: 'flex min-h-28 sm:min-h-40 lg:min-h-36 w-full flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-[var(--play-line)] text-[var(--play-ink-soft)] transition-colors hover:bg-[var(--play-chip)] hover:text-[var(--play-ink)]',
  slotIcon: 'grid size-10 place-items-center rounded-full bg-[var(--play-chip)] sm:size-12',
  slotIconSvg: 'size-5',
  slotLabel: 'text-xs font-extrabold tracking-wider uppercase',
  // Share row of a public game, always in reach
  link: 'flex w-full max-w-sm items-center gap-3 rounded-2xl bg-[var(--play-chip)] px-4 py-3 text-left text-sm font-bold text-[var(--play-ink-soft)] hover:text-[var(--play-ink)]',
  linkMain: 'mr-auto truncate',
  linkGlyph: 'size-5',
  linkCopy: 'shrink-0 text-xs font-extrabold text-[var(--play-ink)]',
  // Share card of a private game, at the centre of the room
  share: `${PANEL} ${LIFT} flex w-full flex-col items-center gap-4 rounded-3xl p-5 text-center sm:flex-row sm:text-left`,
  shareText: 'flex min-w-0 flex-1 flex-col items-center gap-1 sm:items-start',
  shareLabel: 'text-micro font-extrabold tracking-widest text-[var(--play-ink-faint)] uppercase',
  shareCode: 'text-3xl font-extrabold tracking-[0.35em] text-[var(--play-ink)] sm:text-4xl',
  box: `${PANEL} ${LIFT} flex w-full flex-col items-center gap-4 rounded-3xl p-4 sm:gap-5 sm:p-8 lg:gap-4 lg:p-6`,
  // Same boxes in the game's own skin: the block class brings fill, radius and shadow
  boxSkinned:
    'play-lobby-skin flex w-full flex-col items-center gap-4 p-4 sm:gap-5 sm:p-8 lg:gap-4 lg:p-6',
  shareSkinned:
    'play-lobby-skin flex w-full flex-col items-center gap-4 p-5 text-center sm:flex-row sm:text-left',
  // Plain column, flows under the players
  actions: 'flex w-full max-w-sm flex-col gap-3',
  // Quiet way out, under the main key
  exit: 'mx-auto text-sm font-bold text-[var(--play-ink-soft)] underline-offset-4 transition-colors hover:text-[var(--play-ink)] hover:underline disabled:opacity-50',
  note: 'text-center text-sm text-[var(--play-ink-soft)]',
} as const
