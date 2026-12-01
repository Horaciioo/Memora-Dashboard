/**
 * Date picker styles
 * @type {Record<string, string>}
 */

export const DATE_PICKER_STYLES = {
  panel:
    'popover-enter fixed z-[70] w-72 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] glass-panel shadow-[var(--shadow-lg)]',
  head: 'flex items-center justify-between gap-2 border-b border-[var(--color-border)] px-2 py-2',
  month: 'flex-1 text-center text-sm font-bold first-letter:uppercase',
  monthPick:
    'flex-1 rounded-[var(--radius-sm)] py-1 text-center text-sm font-bold transition-colors first-letter:uppercase hover:bg-[var(--color-surface)]',
  step: 'flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)]',
  stepIcon: 'h-4 w-4',
  hint: 'text-xs text-[var(--color-ink-subtle)]',
  action:
    'flex h-7 w-auto items-center justify-center rounded-[var(--radius-sm)] px-2 text-xs text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)]',
  actionOn: 'bg-[var(--color-surface)] font-semibold text-[var(--color-ink)]',
  weekdays:
    'grid grid-cols-7 px-2 pt-2 text-center text-micro font-semibold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  grid: 'grid grid-cols-7 gap-y-0.5 p-2',
  day: 'flex h-8 items-center justify-center rounded-full text-sm tabular-nums transition-colors hover:bg-[var(--color-surface)]',
  dayOutside: 'text-[var(--color-ink-subtle)]/60',
  // Before the earliest day accepted
  dayBarred: 'pointer-events-none opacity-30',
  dayToday: 'font-bold text-[var(--color-ink-accent)]',
  daySelected:
    'bg-[var(--color-brand-600)] text-[var(--color-on-brand)] hover:bg-[var(--color-brand-700)]',
  // Days between the two range edges
  dayInRange: 'rounded-none bg-[var(--color-brand-soft)] text-[var(--color-ink-accent)]',
  dayRangeStart: 'rounded-r-none',
  dayRangeEnd: 'rounded-l-none',
  footer: 'flex items-center gap-2 border-t border-[var(--color-border)] px-2 py-2',
  time: 'w-24 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1 text-sm tabular-nums outline-none',
} as const

/**
 * Date wheel styles, five rows with the centre one selected
 * @type {Record<string, string | number>}
 */

export const DATE_WHEEL = {
  // Years offered before today
  yearsBack: 100,
  // Years offered after today
  yearsAhead: 10,
  // Scroll rest before a row is read
  settleMs: 120,
  frame: 'relative grid grid-cols-[1fr_1.6fr_1fr] gap-1 px-3 py-2',
  framePeriod: 'relative grid grid-cols-[1.6fr_1fr] gap-1 px-3 py-2',
  band: 'pointer-events-none absolute inset-x-3 top-1/2 h-10 -translate-y-1/2 rounded-[var(--radius-md)] bg-[var(--color-picker-wash-strong)]',
  column:
    'h-50 snap-y snap-mandatory overflow-y-scroll [scrollbar-width:none] [mask-image:linear-gradient(transparent,black_30%,black_70%,transparent)]',
  // Two empty rows centre the first and last entries
  spacer: 'block h-20',
  item: 'flex h-10 snap-center items-center justify-center text-body tabular-nums',
  itemOn: 'font-semibold text-[var(--color-ink)]',
  itemOff: 'text-[var(--color-ink-subtle)]',
} as const
