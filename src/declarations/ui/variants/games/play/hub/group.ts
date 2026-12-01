import { NOTE } from '@/declarations/ui/variants/games/play/shared'

/**
 * Group tab: name, members, invitations, proposed games
 * @type {Record<string, string>}
 */

export const PLAY_GROUP = {
  // Name edited in place, same box as the title
  name: 'w-full min-w-0 truncate rounded-lg bg-transparent px-1 text-left text-xl font-bold tracking-tight text-[var(--play-ink)] sm:text-2xl',
  nameInput:
    'w-full min-w-0 rounded-lg bg-[var(--play-chip)] px-1 text-xl font-bold tracking-tight text-[var(--play-ink)] outline-none sm:text-2xl',
  section: 'flex flex-col gap-3',
  heading: 'text-xs font-bold tracking-widest text-[var(--play-ink-soft)] uppercase',
  list: 'flex flex-col gap-2',
  gameArt: 'absolute inset-0 size-full object-cover',
  gameShade:
    'absolute inset-0 bg-gradient-to-t from-[var(--color-media-shade)]/40 via-transparent to-transparent',
  gameTitle:
    'absolute bottom-7 left-3.5 max-w-[55%] truncate text-base font-bold text-[var(--play-on-art)] sm:text-lg drop-shadow-[0_0.1rem_0.3rem_var(--play-drop)]',
  rowText: 'flex min-w-0 flex-1 flex-col',
  rowName: 'truncate text-base font-bold',
  rowNote: NOTE,
  rowOnline: 'size-2.5 shrink-0 rounded-full bg-[var(--play-gold)]',
  actions: 'flex shrink-0 flex-wrap items-center gap-2',
  faces: 'flex -space-x-2',
  // Folded group card, the whole card opens the room
  card: 'group play-end-rise flex w-full flex-col gap-5 rounded-3xl bg-play-nest p-5 text-left ring-1 ring-[var(--play-line)] transition duration-150 hover:-translate-y-0.5 hover:bg-play-lift hover:shadow-[var(--shadow-sm)] focus-visible:outline-2 focus-visible:outline-[var(--play-key)] active:scale-[0.99]',
  cardHead: 'flex items-start gap-3',
  cardName: 'min-w-0 flex-1 truncate text-xl font-extrabold tracking-tight text-[var(--play-ink)]',
  cardOpen:
    'shrink-0 rounded-full bg-[var(--play-chip)] px-3 py-1 text-xs font-bold text-[var(--play-ink-soft)] transition-colors group-hover:bg-[var(--play-key)] group-hover:text-[var(--play-night)]',
  cardFoot: 'flex items-center justify-between gap-3',
  cardGrid: 'grid w-full grid-cols-1 gap-3 md:grid-cols-2',
  // Invitations waiting, lit in gold
  invites: 'flex flex-col gap-3 rounded-3xl bg-play-nest p-4 ring-2 ring-[var(--play-gold)] sm:p-5',
  invite: 'play-end-rise flex flex-wrap items-center gap-3 rounded-2xl bg-play-lift p-3',
  pick: 'flex max-h-72 flex-col gap-1 overflow-y-auto',
  pickRow:
    'flex min-h-11 w-full items-center gap-3 rounded-xl px-2 text-left text-sm font-bold transition-colors hover:bg-[var(--play-chip)]',
  pickRowOn: 'bg-[var(--play-chip)] ring-1 ring-[var(--play-key)]',
  footer: 'flex flex-wrap gap-2 pt-2',
  // Dashed box, same size and gap as a group card
  addBox:
    'flex min-h-36 w-full flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-[var(--play-line)] p-5 text-base font-bold text-[var(--play-ink-soft)] transition-colors hover:bg-play-nest hover:text-[var(--play-ink)] focus-visible:outline-2 focus-visible:outline-[var(--play-key)]',
  addIcon: 'size-6',
  // Creation steps, a timeline above the field
  wizard: 'flex flex-col gap-5 rounded-3xl bg-play-nest p-5 md:col-span-2',
  timeline: 'flex items-center gap-2',
  step: 'flex items-center gap-2 text-sm font-bold text-[var(--play-ink-faint)]',
  stepOn: 'text-[var(--play-ink)]',
  stepDot:
    'grid size-7 shrink-0 place-items-center rounded-full bg-[var(--play-chip)] text-xs tabular-nums',
  stepDotOn: 'bg-[var(--play-key)] text-[var(--play-night)]',
  stepLine: 'h-0.5 min-w-4 flex-1 rounded-full bg-[var(--play-chip)]',
  stepLineOn: 'bg-[var(--play-key)]',
  stepLabel: 'hidden sm:inline',
  recap: 'flex flex-col gap-2 rounded-2xl bg-play-lift p-4',
  recapName: 'truncate text-xl font-extrabold tracking-tight text-[var(--play-ink)]',
} as const

/**
 * Floating note above the bottom bar
 * @type {Record<string, string>}
 */

export const PLAY_NOTE = {
  note: 'play-glass fixed inset-x-4 bottom-28 z-50 mx-auto w-fit max-w-md rounded-2xl px-5 py-3 text-center text-sm font-semibold text-[var(--play-ink)] shadow-lg',
} as const
