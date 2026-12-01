import { BOARD_STYLES } from '@/declarations/ui/variants/data/tables/board'

/**
 * Calendar side rail styles
 * @type {Record<string, string>}
 */

export const CALENDAR_SIDEBAR = {
  // Filters button of the screens without a sidebar
  trigger: 'md:hidden',
  sheetBody: 'flex flex-col gap-6',
  // Sidebar version
  panel: 'flex min-h-0 w-full flex-1 flex-col gap-5 overflow-y-auto px-4 pt-5 pb-4',
  toggle:
    'flex w-full items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] px-4 py-3 text-sm font-semibold',
  mini: 'flex flex-col gap-2',
  miniHead: 'flex items-center justify-between gap-2',
  miniTitle: 'min-w-0 flex-1 pl-2 text-sm font-bold first-letter:uppercase',
  miniSteps: 'flex shrink-0 items-center',
  miniStep:
    'flex size-7 items-center justify-center text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)]',
  miniStepIcon: 'size-4',
  miniGrid: 'grid grid-cols-7 gap-y-0.5 text-center',
  miniWeekday: 'py-1 text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  miniDay:
    'mx-auto flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors hover:bg-[var(--color-hover)]',
  miniDayOutside: 'text-[var(--color-ink-subtle)]',
  miniDayToday:
    'day-blink bg-[var(--page-surface-raised)] text-[var(--page-ink)] shadow-[var(--shadow-sm)] hover:bg-[var(--page-surface-raised)]',
  miniDayInRange: 'bg-[var(--page-surface-raised)] text-[var(--page-ink)]',
  miniDayPicked:
    'bg-[var(--page-surface-raised)] text-[var(--page-ink)] hover:bg-[var(--page-surface-raised)]',
  group: 'flex flex-col gap-px',
  groupTitle:
    'px-3 pb-2 text-caption font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  row: 'flex w-full select-none items-center gap-3 rounded-[var(--radius-lg)] px-3 py-2 text-left text-body font-medium transition-colors hover:bg-[var(--color-surface)]',
  rowLabel: 'min-w-0 flex-1 truncate',
  mark: 'flex size-6 shrink-0 items-center justify-center',
  markOff: 'opacity-45 grayscale',
  // A selected row fades from a light green wash into the ground
  rowOn:
    'bg-[linear-gradient(90deg,color-mix(in_srgb,var(--color-success)_16%,transparent),transparent)] font-semibold text-[var(--color-ink)]',
  // A switched off row reads in retreat
  rowOff: 'text-[var(--color-ink-subtle)]',
  rowGlyph: 'size-5 shrink-0 opacity-70',
  // A selected calendar turns its glyph green
  rowGlyphOn: 'text-[color-mix(in_srgb,var(--color-success)_70%,black)] opacity-100',
  search:
    'w-full rounded-[var(--radius-md)] border border-[var(--color-field-border)] bg-[var(--color-field)] px-3 py-2 text-sm text-[var(--color-on-field)] outline-none placeholder:text-[var(--color-on-field-subtle)] focus:border-[var(--color-field-border-strong)]',
} as const

/**
 * Calendar detail modal styles
 * @type {Record<string, string>}
 */

export const CALENDAR_DETAIL = {
  // Events held by a period, one block per day
  periodDays: 'flex flex-col gap-4',
  periodDay: 'flex flex-col gap-1.5',
  periodDayTitle: 'text-sm font-bold first-letter:uppercase',
  periodEvent:
    'chip-solid flex w-full cursor-pointer items-baseline gap-3 rounded-[var(--radius-md)] px-3 py-2 text-left text-sm transition-[filter] hover:brightness-95',
  periodEventTime: 'w-16 shrink-0 text-xs font-extrabold tabular-nums',
  periodEventTitle: 'min-w-0 flex-1 font-medium break-words',
  periodWait: 'flex justify-center py-4',
  slotPicks: 'grid grid-cols-3 gap-2 sm:grid-cols-4',
  slotPick:
    'cursor-pointer rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-1.5 text-sm font-semibold tabular-nums transition-colors hover:bg-[var(--color-hover)]',
  body: 'flex flex-col gap-6',
  heroSpan:
    'text-center text-section font-medium tracking-tight text-[var(--color-ink)] first-letter:uppercase [&>strong]:font-bold',
  rule: 'h-px w-full bg-[var(--color-border)]',
  facts: 'flex flex-col gap-1.5 text-sm text-[var(--color-ink-subtle)]',
  section: 'flex flex-col gap-3',
  // Names land one after the other once the card is ready
  rollItem:
    'translate-y-1 opacity-0 transition-[opacity,translate] duration-[var(--motion-duration-panel)] ease-out motion-reduce:transition-none group-data-[ready=true]/roll:translate-y-0 group-data-[ready=true]/roll:opacity-100 group-data-[ready=true]/roll:delay-[calc(var(--i)*70ms)]',
  // Tinted tile in the accent, like a task column
  tile: `${BOARD_STYLES.columnTint} flex flex-col gap-3 rounded-[var(--radius-md)] p-3`,
  card: 'flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4',
  answer: 'flex flex-wrap gap-2',
  answered: 'flex items-center justify-center gap-2 text-center text-sm',
  // Small way back under the answer
  changeMind:
    'cursor-pointer text-xs text-[var(--color-ink-subtle)] underline underline-offset-2 transition-colors hover:text-[var(--color-ink)]',
  columns: 'flex flex-col gap-3',
  divider: 'flex justify-center border-t border-[var(--color-border)] pt-4',
  // Content left, divider, roll-call right
  split: 'grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]',
  splitDivider: 'h-px w-full bg-[var(--color-border)] md:h-auto md:w-px',
  main: 'flex min-w-0 flex-col gap-6',
  none: 'text-sm text-[var(--color-ink-subtle)] italic',
} as const
