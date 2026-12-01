import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Creator bilan: a poster, giant numbers, then a lede
 * @type {Record<string, string>}
 */

export const CREATOR_BILAN = {
  hero: 'relative isolate flex min-h-[18rem] flex-col justify-end gap-4 overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-media-shade)] p-6 text-[var(--color-on-media)] shadow-[var(--shadow-lg)] sm:p-10',
  backdrop: 'absolute inset-0 -z-20 h-full w-full scale-110 object-cover blur-2xl saturate-150',
  wash: 'absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_20%_30%,transparent,color-mix(in_srgb,var(--color-media-shade)_75%,transparent))]',
  heroRow: 'flex flex-wrap items-end gap-6',
  portrait: 'shrink-0 shadow-[var(--shadow-lg)] ring-4 ring-[var(--color-on-media)]',
  eyebrow: 'text-xs font-bold tracking-widest uppercase opacity-80',
  name: 'text-5xl leading-none font-bold tracking-tight sm:text-7xl',
  day: 'text-lg font-semibold opacity-90',
  // By the numbers: type does the work, hairlines split the figures
  numbers:
    'overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface',
  numbersGrid: '-mt-px -ml-px grid grid-cols-2 md:grid-cols-3',
  number: 'flex flex-col gap-2 border-t border-l border-[var(--color-border)] p-6 md:p-8',
  numberValue: 'text-5xl leading-none font-bold tracking-tight tabular-nums md:text-7xl',
  numberLabel: 'text-xs font-bold tracking-wide uppercase text-[var(--color-ink)]',
  // Story: one panel, cells split by hairlines
  storyPanel:
    'overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface',
  storyGrid: '-mt-px -ml-px grid grid-cols-1 md:grid-cols-2',
  storyCard:
    'flex min-h-40 flex-col justify-between gap-4 border-t border-l border-[var(--color-border)] p-6',
  storyKicker: 'text-xs font-bold tracking-wide uppercase text-[var(--color-ink)]',
  storyBig: 'text-3xl leading-tight font-bold tracking-tight md:text-4xl',
  storyHint: 'text-sm text-[var(--color-ink-subtle)]',
  storyTimes:
    'flex flex-wrap items-baseline gap-x-3 text-4xl leading-none font-bold tracking-tight tabular-nums md:text-5xl',
  storyTimesArrow: 'text-2xl font-semibold text-[var(--color-ink-subtle)]',
} as const

/**
 * Report of a live: figures, timeline, moderators, log
 * @type {Record<string, string>}
 */

export const LIVE_REPORT = {
  wrapper: 'mx-auto flex w-full max-w-7xl flex-col gap-10',
  // Title of the bilan, the creator and the day
  heading: 'text-3xl leading-tight font-bold tracking-tight md:text-4xl',
  toolbar: 'flex flex-wrap items-center justify-center gap-3 print:hidden',
  notice: 'rounded-[var(--radius-lg)] bg-[var(--color-caution-soft)] px-4 py-3 text-sm',
  // Key figures: one framed panel, cells split by hairlines
  figures: 'flex flex-col gap-10',
  figureGroupTitle: PROPERTY_LABEL,
  figurePanel:
    'overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface',
  // Shifted by one hairline so the outer edge draws none
  figureGrid: '-mt-px -ml-px grid',
  figureHero: 'grid-cols-1 sm:grid-cols-3',
  figureRow: 'grid-cols-2 lg:grid-cols-4',
  figureRowThree: 'grid-cols-1 sm:grid-cols-3',
  figureCell:
    'flex min-w-0 flex-col gap-2 border-t border-l border-[var(--color-border)] p-5 text-left sm:p-6',
  figureCellPickable:
    'cursor-pointer transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  figureLabel: PROPERTY_LABEL,
  figureValue: 'truncate text-3xl leading-none font-bold tracking-tight tabular-nums md:text-4xl',
  figureValueHero: 'text-5xl md:text-6xl',
  // Timeline
  chart: 'flex h-40 items-end gap-0.5',
  bar: 'group relative flex h-full flex-1 items-end',
  barFill:
    'w-full rounded-t-sm bg-[var(--color-brand-600)] transition-colors group-hover:bg-[var(--color-brand-800)]',
  barEmpty: 'h-px w-full bg-[var(--color-border)]',
  barTip:
    'pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 rounded-[var(--radius-sm)] bg-[var(--color-ink)] px-2 py-1 text-xs whitespace-nowrap text-[var(--color-surface)] group-hover:block',
  axis: 'mt-2 flex justify-between text-xs text-[var(--color-ink-subtle)] tabular-nums',
  peak: 'mt-4 text-sm text-[var(--color-ink-subtle)]',
  // Livecon frise under the timeline
  friseBlock: 'mt-6 flex flex-col gap-3 border-t border-[var(--color-border)] pt-5',
  frise: 'flex h-2.5 gap-0.5',
  friseSlice: 'h-full first:rounded-l-full last:rounded-r-full',
  friseLegend: 'flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--color-ink-subtle)]',
  friseKey: 'inline-flex items-center gap-1.5',
  friseDot: 'h-2.5 w-2.5 rounded-full',
  // Ranking of sanctions: one list, a hairline between people
  rankList: 'flex flex-col divide-y divide-[var(--color-border)]',
  rankRow:
    'grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-4 first:pt-0 last:pb-0',
  rankPlace: 'text-lg font-bold tabular-nums text-[var(--color-ink-subtle)]',
  rankWho: 'flex min-w-0 items-center gap-3 font-bold tracking-tight',
  rankKinds: 'col-start-2 text-sm text-[var(--color-ink-subtle)]',
  rankCount:
    'col-start-3 row-span-2 row-start-1 text-3xl leading-none font-bold tracking-tight tabular-nums',
  // Roll-call against what was done
  compare: 'w-full text-left text-sm',
  compareHead:
    'border-b border-[var(--color-border)] pb-2 text-xs font-bold tracking-wide uppercase text-[var(--color-ink-subtle)]',
  compareRow: 'border-b border-[var(--color-border)] last:border-b-0',
  compareCell: 'py-3 pr-4 align-middle tabular-nums',
  compareWho: 'flex items-center gap-3 font-semibold',
  compareExtra: 'font-semibold',
  compareMissed: 'inline-flex items-center gap-1.5 font-semibold text-[var(--color-danger)]',
  compareInside: 'inline-flex items-center gap-1.5 text-[var(--color-ink-subtle)]',
  compareGlyph: 'size-4 shrink-0',
  // Notes left on viewers
  noteTotal: 'text-5xl leading-none font-bold tracking-tight tabular-nums',
  noteTotalRow: 'flex flex-wrap items-baseline gap-3 pb-4',
  noteGrid: 'flex flex-col divide-y divide-[var(--color-border)]',
  noteBox: 'flex flex-col gap-3 py-5 first:pt-0 last:pb-0',
  noteAuthor: 'flex items-center gap-3 font-semibold',
  noteAuthorCount: 'ml-auto text-xs font-bold text-[var(--color-ink-subtle)]',
  noteList: 'grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-2',
  noteItem: 'flex flex-col gap-0.5',
  noteOn: 'text-xs font-bold text-[var(--color-ink-subtle)] tabular-nums',
  noteBody: 'text-sm',
  // Moderator picker and the page of one moderator
  picker: 'flex flex-wrap items-center justify-center gap-2',
  pick: 'inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] card-surface px-3 py-1.5 text-sm font-semibold transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  pickOn:
    'border-transparent bg-[var(--color-brand-600)] text-[var(--color-on-brand)] hover:bg-[var(--color-brand-700)]',
  detailHead: 'flex flex-wrap items-center gap-5 px-1',
  detailWho: 'flex min-w-0 flex-col gap-1',
  detailName: 'flex flex-wrap items-center gap-3 text-3xl font-bold tracking-tight',
  detailColumns: 'grid grid-cols-1 gap-6 lg:grid-cols-2',
  tabs: 'flex justify-center',
  // Who moderated and for how long
  // One line per moderator: who and time on the left, their stretch on the live on the right
  team: 'flex flex-col divide-y divide-[var(--color-border)]',
  teamRow:
    'grid grid-cols-1 items-center gap-x-8 gap-y-3 py-5 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]',
  teamIdentity: 'flex min-w-0 items-center gap-4',
  teamPickable:
    'cursor-pointer rounded-[var(--radius-lg)] transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  teamText: 'flex min-w-0 flex-col gap-1',
  teamWho: 'flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-lg font-bold tracking-tight',
  teamTags: 'flex flex-wrap items-center gap-x-3 gap-y-1',
  // Track: hour lines, the hours given as a tinted zone, the time done in brand, the extra in ink
  teamTrackBox: 'flex min-w-0 flex-col gap-1',
  teamTrack:
    'relative h-9 w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-surface-sunken)]',
  teamGrid: 'absolute inset-y-0 w-px bg-[var(--color-border)]',
  teamZone: 'absolute inset-y-0 bg-[color-mix(in_srgb,var(--color-ink)_8%,transparent)]',
  teamZoneMissed:
    'absolute inset-y-0 bg-[var(--color-danger-soft)] bg-[repeating-linear-gradient(135deg,transparent_0_6px,rgb(184_58_58/0.16)_6px_12px)]',
  teamStretch: 'absolute inset-y-2.5 rounded-full bg-[var(--color-brand-600)]',
  teamExtra: 'absolute inset-y-2.5 rounded-full bg-[var(--color-ink)]',
  teamMarks: 'relative h-4',
  teamMark:
    'absolute -translate-x-1/2 text-micro font-bold tabular-nums text-[var(--color-ink-subtle)]',
  teamMarkMissed: 'text-[var(--color-danger)]',
  teamAxis: 'mb-2 hidden grid-cols-[minmax(0,22rem)_minmax(0,1fr)] gap-x-8 md:grid',
  teamAxisTrack: 'relative h-4',
  teamAxisLabel:
    'absolute -translate-x-1/2 text-micro font-semibold tabular-nums text-[var(--color-ink-subtle)]',
  teamNote: 'text-xs font-normal text-[var(--color-ink-subtle)]',
  teamSpan: 'text-sm text-[var(--color-ink-subtle)] tabular-nums',
  spanTotal: 'font-bold text-[var(--color-ink)]',
  spanHour: 'font-bold text-[var(--color-ink)]',
  spanAbsent:
    'inline-flex flex-wrap items-center gap-x-2 text-sm font-semibold text-[var(--color-danger)] tabular-nums [&_strong]:text-[var(--color-danger)]',
  spanAbsentGlyph: 'size-4 shrink-0',
  reinforcementTag:
    'inline-flex shrink-0 items-center rounded-[var(--radius-sm)] bg-[var(--color-info)] px-2 py-0.5 text-micro font-bold tracking-wide text-[var(--color-on-solid)] uppercase',
  spanExtra: 'block text-xs font-semibold italic text-[var(--color-ink-subtle)]',
  // Where someone moderated, a bare logo beside the name
  origin: 'inline-flex shrink-0 items-center',
  originGlyph: 'size-4',
  // Moderators
  rows: 'flex flex-col',
  row: 'grid grid-cols-1 items-baseline gap-x-6 gap-y-1 border-t border-[var(--color-border)] py-4 first:border-t-0 md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]',
  rowName: 'truncate font-semibold',
  rowNameMuted: 'truncate font-semibold text-[var(--color-ink-subtle)]',
  rowTrack: 'h-2.5 overflow-hidden rounded-full bg-[var(--color-border)]',
  rowFill: 'block h-full rounded-full bg-[var(--color-brand-600)]',
  rowValue: 'text-right text-sm tabular-nums',
  // Sentence of a moderator: colours and bold on the figures
  rowSentence: 'text-base leading-relaxed',
  sentenceActive: 'font-bold',
  sentenceScreen: 'font-bold',
  sentenceActions: 'font-bold',
  rowMeta: 'block text-xs text-[var(--color-ink-subtle)]',
  kinds: 'grid grid-cols-1 gap-2 sm:grid-cols-2',
  kind: 'flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2',
  kindIcon: 'h-6 w-6 shrink-0',
  kindLabel: 'flex-1 text-sm',
  kindCount: 'text-sm font-bold tabular-nums',
  exports: 'flex flex-wrap gap-3 print:hidden',
  // Log
  logHead: 'flex flex-wrap items-center justify-between gap-3',
  log: 'flex flex-col',
  line: 'grid grid-cols-[3.5rem_minmax(0,9rem)_minmax(0,1fr)] items-start gap-3 border-t border-[var(--color-border)] py-2.5 text-sm first:border-t-0',
  lineTime: 'text-xs text-[var(--color-ink-subtle)] tabular-nums pt-0.5',
  lineActor: 'truncate font-semibold',
  lineBody: 'flex min-w-0 flex-col gap-0.5',
  lineWhat: 'flex flex-wrap items-center gap-x-2',
  lineIcon: 'h-4 w-4 shrink-0',
  lineDetail: 'truncate text-xs text-[var(--color-ink-subtle)]',
  lineFailed: 'text-xs font-semibold text-[var(--color-danger)]',
  empty: 'text-sm text-[var(--color-ink-subtle)] italic',
  // Past lives on the lives page
  pastWrap: 'mx-auto w-full max-w-7xl',
  past: 'flex flex-col',
  pastRow: 'flex flex-col gap-3 border-t border-[var(--color-border)] py-3 first:border-t-0',
  pastWho: 'flex w-full min-w-0 items-start gap-3',
  pastBody: 'flex min-w-0 flex-1 flex-col',
  pastName: 'font-semibold',
  pastMeta: 'text-sm text-[var(--color-ink-subtle)]',
  pastLinks: 'mt-3 grid w-full grid-flow-col auto-cols-fr gap-2',
  pastLink: 'w-full text-center',
  // Creator report reads like a letter
  letter: 'mx-auto flex w-full max-w-3xl flex-col gap-8',
  sentence: 'text-lg leading-relaxed',
} as const
