import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'
import { LIFT, PANEL, SETUP_BLUE } from '@/declarations/ui/variants/games/play/shared'
import { setupStyles } from '@/declarations/ui/variants/games/play/setupStyles'

// Navy paper sheet with blue drop
const SHEET =
  'rounded-2xl bg-white p-[min(2.4dvh,1.5rem)] [--play-ink:var(--play-baccalaureat-ink)] [--play-ink-soft:var(--play-baccalaureat-deep)] [--play-ink-faint:rgb(28_59_143/0.5)] shadow-[0_0_0_0.18rem_var(--play-baccalaureat-deep),0.4rem_0.4rem_0_0.18rem_var(--play-baccalaureat)]'

/**
 * Baccalaureat board
 * @type {Record<string, string>}
 */

export const BAC_BOARD = {
  // Phase on screen
  board:
    'relative flex size-full flex-col items-center justify-center gap-[min(2dvh,1rem)] overflow-hidden px-4 pt-24 pb-28 max-md:pb-20 md:pr-[23rem]',
  // HUD figures letter
  hudLetter: 'text-3xl leading-none font-black text-[var(--play-ink-soft)]',
  // Phone keeps the seconds alone
  hudClockTrack: 'hidden h-2 w-24 overflow-hidden rounded-full bg-[var(--play-chip)] md:block',
  hudClockBar:
    'block h-full rounded-full bg-[var(--play-ink-soft)] transition-[width] duration-1000 ease-linear',
  hudClockLow: 'bg-[var(--color-danger)]',
  hudLow: 'text-[var(--color-danger)]',
  // Countdown in place of the board
  inline: 'grid place-items-center',
  // Spectator waiting for the words
  wait: 'grid place-content-center justify-items-center gap-2 text-center',
  waitLead: 'text-xl font-extrabold text-[var(--play-ink)]',
  waitNote: 'text-sm font-semibold text-[var(--play-ink-soft)]',
  // Countdown centred in the game box
  overlay: 'pointer-events-none absolute inset-0 z-30 m-0! grid place-items-center',
  stage: 'relative flex flex-col items-center justify-center gap-6 text-center',
  stageLead:
    'relative rounded-full bg-[rgb(0_0_0/0.35)] px-5 py-2 text-sm font-extrabold tracking-[0.3em] text-white uppercase',
  figure:
    'play-figure play-figure-blue text-[11rem] leading-none font-black tabular-nums sm:text-[14rem]',
  // Stop call face & word
  stop: 'flex items-center justify-end gap-2',
  stopWord:
    'play-stop text-3xl leading-none font-extrabold tracking-tight text-[var(--color-danger)]',
  // Writing sheet one field per category
  sheet: 'flex min-h-0 w-full flex-col items-center',
  // One page of fields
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
  // Line at the bottom
  lead: 'text-center text-sm font-semibold text-[var(--play-ink-soft)]',
  leadStrong: 'font-black text-white',
  // Review table row per category
  table:
    'grid min-h-0 w-full grid-cols-[minmax(4.5rem,0.9fr)_repeat(var(--cols),minmax(0,1fr))] auto-rows-[minmax(3.6rem,min(4.8rem,9dvh))] items-stretch gap-1.5',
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
  // Checks & crosses side by side
  ballots: 'flex w-full min-w-0 flex-wrap items-center justify-center gap-1',
  side: 'flex items-center gap-1 rounded-full p-0.5',
  sideYes: 'bg-[color-mix(in_srgb,var(--color-success)_28%,white)]',
  sideNo: 'bg-[color-mix(in_srgb,var(--color-danger)_24%,white)]',
  sideVoters: 'flex items-center -space-x-1.5 pr-0.5',
  ballot:
    'grid size-6 shrink-0 place-items-center rounded-full bg-[var(--play-panel-strong)] text-[var(--play-ink-soft)] transition-transform enabled:hover:scale-110 disabled:opacity-60 disabled:aria-pressed:opacity-100',
  ballotYes: 'enabled:hover:bg-[var(--color-success)] enabled:hover:text-white',
  ballotNo: 'enabled:hover:bg-[var(--color-danger)] enabled:hover:text-white',
  ballotOnYes: 'bg-[var(--color-success)] text-white',
  ballotOnNo: 'bg-[var(--color-danger)] text-white',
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
 * Running game session page
 * @type {Record<string, string>}
 */

export const BAC_SESSION = {
  page: 'relative w-full pb-6',
  // Table alone on the screen
  pageFull: 'play-room fixed inset-0 z-50 overflow-hidden',
  mainFull: 'flex h-full min-w-0 flex-col',
  // Empty marker for full screen room
  groundMark: 'hidden',
  // Chat open beside the table
  mainBeside:
    'transition-[padding] duration-[var(--motion-duration-panel)] ease-[var(--motion-ease-out)] lg:pr-[min(var(--play-side-open),100vw)] motion-reduce:transition-none',
  exitIcon: 'size-4',
  // Full screen table scrolls
  boxFull: 'play-boxfull flex min-h-0 flex-1 flex-col overflow-y-auto',
  // Same panel keeps ink readable
  boxFullPad: `${PANEL} ${LIFT} backdrop-blur-none! backdrop-saturate-100! m-4 mt-20 gap-5 p-5 sm:m-6 sm:mt-24 sm:p-6 *:first:mt-auto *:last:mb-auto *:pb-0!`,
  // Own HUD table is whole page
  boxFullHud: 'size-full overflow-hidden!',
  // Chat laid over a HUD table
  hudChat: 'fixed right-3 bottom-3 z-[60] w-72 max-w-[40%] md:right-5 md:bottom-5',
  // Stage keys floating top corner
  keys: 'flex items-center gap-2',
  keysFull:
    'fixed top-8 right-8 z-50 sm:top-10 sm:right-10 transition-[right] duration-[var(--motion-duration-panel)] ease-[var(--motion-ease-out)] motion-reduce:transition-none',
  keysIcon: 'size-5',
  exitKey: 'play-key play-key-ghost inline-flex items-center gap-2 px-3 py-2 text-sm font-bold',
  keyButton: 'px-3! py-2!',
  // Sound card under sound key
  keyHolder: 'relative',
  volumeCard:
    'absolute top-full right-0 z-10 mt-2 flex w-64 max-w-[calc(100vw-1.5rem)] flex-col gap-1 rounded-[var(--radius-md)] bg-[var(--play-panel,var(--color-surface))] p-3 shadow-lg ring-1 ring-[var(--play-line,var(--color-border))]',
  // Game menu card under menu key
  menuCard:
    'absolute top-full right-0 z-10 mt-2 flex w-64 max-w-[calc(100vw-1.5rem)] flex-col gap-1 rounded-[var(--radius-md)] bg-[var(--play-panel,var(--color-surface))] p-2 shadow-lg ring-1 ring-[var(--play-line,var(--color-border))]',
  menuRow:
    'flex w-full items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-left text-sm font-bold text-[var(--play-ink)] transition-colors hover:bg-black/5',
  // Column flush against the right edge
  side: 'mt-4 flex min-w-0 flex-col gap-3 lg:fixed lg:top-[var(--play-bar-h)] lg:right-0 lg:bottom-0 lg:z-40 lg:mt-0 lg:pb-28',
  // Full screen flush right over table
  sideFull:
    'fixed right-0 z-40 mt-0 w-[min(var(--play-side-open),100vw)]! transition-transform duration-[var(--motion-duration-panel)] ease-[var(--motion-ease-out)] motion-reduce:transition-none',
  // Starts under the keys
  sideFullPad: 'top-20! bottom-4! pb-0! sm:top-24! sm:bottom-6!',
  sideShown: 'translate-x-0',
  sideHidden: 'pointer-events-none translate-x-full',
  // Crowd window players
  crowd: `${PANEL} ${LIFT} flex shrink-0 flex-col gap-3 p-4 lg:rounded-r-none`,
  group: 'flex min-w-0 flex-col gap-2',
  groupTitle: 'text-xs font-extrabold tracking-widest text-[var(--play-ink-soft)] uppercase',
  stack: 'flex flex-wrap items-center -space-x-2.5',
  stacked: 'rounded-full ring-2 ring-[var(--play-ring)]',
  faceAway: 'opacity-40 grayscale',
  empty: 'text-sm italic text-[var(--play-ink-faint)]',
  fold: 'inline-flex size-9 shrink-0 items-center justify-center rounded-xl text-[var(--play-ink-soft)] hover:bg-[var(--play-chip)] hover:text-[var(--play-ink)]',
  foldIcon: 'size-5',
  // Avatars in a row
  progress: 'flex flex-wrap items-center justify-center gap-5',
  progressItem: 'relative',
  badge:
    'absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full ring-2 ring-[var(--play-ring)]',
  badgeDone: 'bg-[var(--play-baccalaureat)] text-[var(--play-on-art)]',
  badgeWriting: 'bg-[var(--play-panel-strong)] text-[var(--play-ink)]',
  badgeIcon: 'size-3.5',
  // Feed of the session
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
  // Memora line for table loading
  feedBrain: 'size-6 shrink-0 object-contain',
  feedFailed: 'font-bold text-[var(--play-danger,var(--color-danger))]',
} as const

/**
 * New Baccalaureat setup drawer
 * @type {PlaySetupStyles}
 */

export const BAC_SETUP = setupStyles(SETUP_BLUE)

/**
 * Rules of a game
 * @type {Record<string, string>}
 */

export const BAC_RULES = {
  list: 'flex flex-col divide-y divide-[var(--color-border)]',
  row: 'flex flex-col gap-1 py-3 first:pt-0 last:pb-0',
  label: PROPERTY_LABEL,
  value: 'text-sm text-[var(--color-ink)]',
} as const
