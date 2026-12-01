import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'
import { LIFT, PANEL, SETUP_BLUE } from '@/declarations/ui/variants/games/play/shared'
import { setupStyles } from '@/declarations/ui/variants/games/play/setupStyles'

// Paper sheet the phase lives on: navy outline, hard blue drop, navy ink
const SHEET =
  'rounded-2xl bg-white p-[min(2.4dvh,1.5rem)] [--play-ink:var(--play-baccalaureat-ink)] [--play-ink-soft:var(--play-baccalaureat-deep)] [--play-ink-faint:rgb(28_59_143/0.5)] shadow-[0_0_0_0.18rem_var(--play-baccalaureat-deep),0.4rem_0.4rem_0_0.18rem_var(--play-baccalaureat)]'

/**
 * Baccalaureat board, phase by phase
 * @type {Record<string, string>}
 */

export const BAC_BOARD = {
  // Phase on screen, rising in
  board:
    'relative flex size-full flex-col items-center justify-center gap-[min(2dvh,1rem)] overflow-hidden px-4 pt-24 pb-28 max-md:pb-20 md:pr-[23rem]',
  // HUD figures: the letter, the clock bar
  hudLetter: 'text-3xl leading-none font-black text-[var(--play-ink-soft)]',
  // Phone keeps the seconds alone, the bar would push the keys out
  hudClockTrack: 'hidden h-2 w-24 overflow-hidden rounded-full bg-[var(--play-chip)] md:block',
  hudClockBar:
    'block h-full rounded-full bg-[var(--play-ink-soft)] transition-[width] duration-1000 ease-linear',
  hudClockLow: 'bg-[var(--color-danger)]',
  hudLow: 'text-[var(--color-danger)]',
  // Countdown in place of the board, no veil behind
  inline: 'grid place-items-center',
  // Spectator waiting for the words
  wait: 'grid place-content-center justify-items-center gap-2 text-center',
  waitLead: 'text-xl font-extrabold text-[var(--play-ink)]',
  waitNote: 'text-sm font-semibold text-[var(--play-ink-soft)]',
  // Countdown centred in the game box, nothing tinted behind it
  overlay: 'pointer-events-none absolute inset-0 z-30 m-0! grid place-items-center',
  stage: 'relative flex flex-col items-center justify-center gap-6 text-center',
  stageLead:
    'relative rounded-full bg-[rgb(0_0_0/0.35)] px-5 py-2 text-sm font-extrabold tracking-[0.3em] text-white uppercase',
  figure:
    'play-figure play-figure-blue text-[11rem] leading-none font-black tabular-nums sm:text-[14rem]',
  // Someone called stop: their face, then the word, in place of the clock
  stop: 'flex items-center justify-end gap-2',
  stopWord:
    'play-stop text-3xl leading-none font-extrabold tracking-tight text-[var(--color-danger)]',
  // Writing sheet: one lined field per category, as many columns as fit
  sheet: 'flex min-h-0 w-full flex-col items-center',
  // One page of fields, spread evenly
  fields: 'flex min-h-0 flex-col justify-center gap-[min(1.6dvh,0.8rem)]',
  field:
    'flex items-center gap-3 rounded-xl border-2 border-[var(--play-baccalaureat-glow)] bg-[color-mix(in_srgb,var(--play-baccalaureat-glow)_14%,white)] px-3 transition-colors focus-within:border-[var(--play-baccalaureat-deep)] focus-within:bg-white',
  fieldIndex:
    'grid size-8 shrink-0 place-items-center rounded-full bg-[var(--play-baccalaureat-deep)] text-sm font-black text-white',
  fieldDone: 'bg-[var(--color-success)]',
  fieldIcon: 'size-5',
  fieldBody: 'flex min-w-0 flex-1 items-center gap-3',
  fieldLabel:
    'w-[6.5rem] shrink-0 truncate text-xs leading-tight font-extrabold tracking-wide text-[var(--play-ink-soft)] uppercase',
  input:
    'w-full bg-transparent text-lg font-extrabold text-[var(--play-ink)] placeholder:text-base placeholder:font-normal placeholder:text-[var(--play-ink-faint)] focus:outline-none',
  stopButton:
    'rounded-xl bg-white px-8 py-2 text-lg font-black text-[var(--play-baccalaureat-ink)] shadow-[0_0.25rem_0_var(--play-baccalaureat-glow)] transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-45',
  actions: 'flex flex-wrap items-center justify-center gap-3',
  // Line at the bottom, like the Bomb Party hint
  lead: 'text-center text-sm font-semibold text-[var(--play-ink-soft)]',
  leadStrong: 'font-black text-white',
  // Review table: a row per category, a column per player
  table:
    'grid min-h-0 w-full grid-cols-[minmax(4.5rem,0.9fr)_repeat(var(--cols),minmax(0,1fr))] auto-rows-[minmax(3rem,min(4.2rem,7.5dvh))] items-stretch gap-1.5',
  tableHead:
    'flex items-center justify-center gap-1.5 px-1 text-xs font-bold text-[var(--play-ink-soft)]',
  tableName: 'truncate',
  categoryName:
    'flex items-center text-xs font-extrabold tracking-wide text-[var(--play-ink-soft)] uppercase',
  card: 'flex min-h-0 min-w-0 flex-col items-center justify-center gap-0.5 overflow-hidden rounded-xl border-2 border-[var(--play-baccalaureat-glow)] bg-[color-mix(in_srgb,var(--play-baccalaureat-glow)_14%,white)] px-1.5 text-center',
  cardYes: 'border-[var(--color-success)] bg-[color-mix(in_srgb,var(--color-success)_16%,white)]',
  cardNo: 'border-[var(--color-danger)] bg-[color-mix(in_srgb,var(--color-danger)_12%,white)]',
  cardBody: 'flex w-full min-w-0 flex-col items-center',
  cardWord: 'truncate text-sm font-extrabold text-[var(--play-ink)]',
  cardWordOff: 'line-through opacity-50',
  cardEmpty: 'truncate text-xs italic text-[var(--play-ink-faint)]',
  cardTag: 'truncate text-[0.6rem] leading-none font-bold text-[var(--play-ink-soft)]',
  // Check or cross under the avatar
  verdict: 'grid size-6 place-items-center rounded-full',
  verdictYes: 'bg-[var(--color-success)] text-white',
  verdictNo: 'bg-[var(--color-danger)] text-white',
  verdictNone: 'bg-[var(--play-panel-strong)] text-[var(--play-ink-faint)]',
  verdictIcon: 'size-3.5',
  // Ballot buttons, then the locked vote
  ballots: 'flex shrink-0 items-center gap-1',
  ballot:
    'grid size-6 place-items-center rounded-full bg-[var(--play-panel-strong)] text-[var(--play-ink-soft)] transition-transform hover:scale-110 disabled:opacity-50',
  ballotYes: 'hover:bg-[var(--color-success)] hover:text-white',
  ballotNo: 'hover:bg-[var(--color-danger)] hover:text-white',
  ballotOnYes: 'bg-[var(--color-success)] text-white',
  ballotOnNo: 'bg-[var(--color-danger)] text-white',
  ballotOff: 'opacity-35 grayscale',
  ballotIcon: 'size-3.5',
  points:
    'shrink-0 rounded-full bg-[var(--play-baccalaureat)] px-2 py-0.5 text-xs font-black tabular-nums text-white',
  pointsNone: 'bg-[var(--play-panel-strong)] text-[var(--play-ink-faint)]',
  // Winner line of the round
  roundLine: 'text-center',
  heroPoints: 'text-[var(--play-baccalaureat-glow)]',
  // Final ranking under the podium
  ranks: 'grid w-full max-w-5xl grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-2',
  rank: `${PANEL} flex items-center gap-3 px-3 py-2.5`,
  rankIndex: 'w-6 text-center text-sm font-extrabold tabular-nums text-[var(--play-ink-faint)]',
  rankName: 'min-w-0 flex-1 truncate text-sm font-extrabold',
  rankPoints: 'text-sm font-extrabold tabular-nums text-[var(--play-ink)]',
  highlights: 'grid gap-3 sm:grid-cols-2',
  highlight: `${PANEL} flex flex-col gap-1 p-3`,
} as const

/**
 * Session page of a running game: the table, and a column flush right holding crowd, chat and feed
 * @type {Record<string, string>}
 */

export const BAC_SESSION = {
  page: 'relative w-full pb-6',
  // Table alone on the screen, the side column slides over it from the right
  pageFull: 'play-room fixed inset-0 z-50 overflow-hidden',
  mainFull: 'flex h-full min-w-0 flex-col',
  // Empty marker carrying the game ground into the full screen room
  groundMark: 'hidden',
  // Chat open beside the table, never over it on wide screens
  mainBeside:
    'transition-[padding] duration-[var(--motion-duration-panel)] ease-[var(--motion-ease-out)] lg:pr-[min(var(--play-side-open),100vw)] motion-reduce:transition-none',
  exitIcon: 'size-4',
  // Full screen table scrolls when taller than the screen
  boxFull: 'play-boxfull flex min-h-0 flex-1 flex-col overflow-y-auto',
  // Same panel as the page so the ink stays readable, content centred as one group, dock margin dropped
  boxFullPad: `${PANEL} ${LIFT} backdrop-blur-none! backdrop-saturate-100! m-4 mt-20 gap-5 p-5 sm:m-6 sm:mt-24 sm:p-6 *:first:mt-auto *:last:mb-auto *:pb-0!`,
  // Own HUD: the table is the whole page, no panel and no margin
  boxFullHud: 'size-full overflow-hidden!',
  // Chat laid over a HUD table, last lines in the corner opposite the score card
  hudChat: 'fixed right-3 bottom-3 z-[60] w-72 max-w-[40%] md:right-5 md:bottom-5',
  // Stage keys: floating in the top corner, the chat column starts under them
  keys: 'flex items-center gap-2',
  keysFull:
    'fixed top-8 right-8 z-50 sm:top-10 sm:right-10 transition-[right] duration-[var(--motion-duration-panel)] ease-[var(--motion-ease-out)] motion-reduce:transition-none',
  keysIcon: 'size-5',
  exitKey: 'play-key play-key-ghost inline-flex items-center gap-2 px-3 py-2 text-sm font-bold',
  keyButton: 'px-3! py-2!',
  // Sound card hanging under the sound key
  keyHolder: 'relative',
  volumeCard:
    'absolute top-full right-0 z-10 mt-2 flex w-64 max-w-[calc(100vw-1.5rem)] flex-col gap-1 rounded-[var(--radius-md)] bg-[var(--play-panel,var(--color-surface))] p-3 shadow-lg ring-1 ring-[var(--play-line,var(--color-border))]',
  // Game menu card hanging under the menu key, one row per way out
  menuCard:
    'absolute top-full right-0 z-10 mt-2 flex w-64 max-w-[calc(100vw-1.5rem)] flex-col gap-1 rounded-[var(--radius-md)] bg-[var(--play-panel,var(--color-surface))] p-2 shadow-lg ring-1 ring-[var(--play-line,var(--color-border))]',
  menuRow:
    'flex w-full items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-left text-sm font-bold text-[var(--play-ink)] transition-colors hover:bg-black/5',
  // Column flush against the right edge, under the shell bar
  side: 'mt-4 flex min-w-0 flex-col gap-3 lg:fixed lg:top-[var(--play-bar-h)] lg:right-0 lg:bottom-0 lg:z-40 lg:mt-0 lg:pb-28',
  // Full screen: flush right over the table, slides in and out
  sideFull:
    'fixed right-0 z-40 mt-0 w-[min(var(--play-side-open),100vw)]! transition-transform duration-[var(--motion-duration-panel)] ease-[var(--motion-ease-out)] motion-reduce:transition-none',
  // Starts under the keys, same foot as the padded table
  sideFullPad: 'top-20! bottom-4! pb-0! sm:top-24! sm:bottom-6!',
  sideShown: 'translate-x-0',
  sideHidden: 'pointer-events-none translate-x-full',
  // Crowd window: players, then spectators when there are some
  crowd: `${PANEL} ${LIFT} flex shrink-0 flex-col gap-3 p-4 lg:rounded-r-none`,
  group: 'flex min-w-0 flex-col gap-2',
  groupTitle: 'text-xs font-extrabold tracking-widest text-[var(--play-ink-soft)] uppercase',
  stack: 'flex flex-wrap items-center -space-x-2.5',
  stacked: 'rounded-full ring-2 ring-[var(--play-ring)]',
  faceAway: 'opacity-40 grayscale',
  empty: 'text-sm italic text-[var(--play-ink-faint)]',
  fold: 'inline-flex size-9 shrink-0 items-center justify-center rounded-xl text-[var(--play-ink-soft)] hover:bg-[var(--play-chip)] hover:text-[var(--play-ink)]',
  foldIcon: 'size-5',
  // Avatars in a row, done or still writing
  progress: 'flex flex-wrap items-center justify-center gap-5',
  progressItem: 'relative',
  badge:
    'absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full ring-2 ring-[var(--play-ring)]',
  badgeDone: 'bg-[var(--play-baccalaureat)] text-[var(--play-on-art)]',
  badgeWriting: 'bg-[var(--play-panel-strong)] text-[var(--play-ink)]',
  badgeIcon: 'size-3.5',
  // Feed of the session, under the chat
  feedBox: `${PANEL} ${LIFT} flex max-h-60 min-h-0 shrink-0 flex-col gap-3 p-4 lg:rounded-r-none`,
  feedTitle: 'text-sm font-extrabold tracking-wide uppercase',
  feed: 'flex min-h-0 flex-col gap-1 overflow-y-auto',
  feedLine: 'flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-[var(--play-ink)]',
  feedName: 'font-extrabold',
  feedAction: 'mt-1.5 flex',
  feedText: 'min-w-0 flex-1 text-[var(--play-ink-soft)]',
  feedTime: 'text-[0.7rem] font-semibold tabular-nums text-[var(--play-ink-faint)]',
  feedMark:
    'grid size-6 shrink-0 place-items-center rounded-full bg-[var(--play-chip)] text-[var(--play-blue-ink)]',
  feedMarkIcon: 'size-3.5',
  // Memora's own line: loading of the table
  feedBrain: 'size-6 shrink-0 object-contain',
  feedFailed: 'font-bold text-[var(--play-danger,var(--color-danger))]',
} as const

/**
 * Setup drawer of a new Baccalaureat game
 * @type {PlaySetupStyles}
 */

export const BAC_SETUP = setupStyles(SETUP_BLUE)

/**
 * Rules of a game, read only, in a page drawer
 * @type {Record<string, string>}
 */

export const BAC_RULES = {
  list: 'flex flex-col divide-y divide-[var(--color-border)]',
  row: 'flex flex-col gap-1 py-3 first:pt-0 last:pb-0',
  label: PROPERTY_LABEL,
  value: 'text-sm text-[var(--color-ink)]',
} as const
