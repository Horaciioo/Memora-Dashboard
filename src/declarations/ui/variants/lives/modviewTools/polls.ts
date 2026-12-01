/**
 * Poll banner and its form
 * @type {Record<string, string>}
 */

export const MODVIEW_POLL = {
  root: 'relative z-10 m-2 flex shrink-0 flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-raised)] text-sm shadow-[var(--shadow-md)]',
  timer: 'h-1 w-full bg-[var(--color-hover)]',
  timerFill: 'h-full bg-[var(--color-brand-600)] transition-[width] duration-1000 ease-linear',
  body: 'flex flex-col gap-1.5 px-3 py-2',
  head: 'flex items-center gap-1.5 text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  headIcon: 'h-3.5 w-3.5 shrink-0',
  headText: 'min-w-0 truncate',
  tools: 'ml-auto flex shrink-0 items-center gap-1',
  end: 'rounded-[var(--radius-sm)] px-1.5 py-0.5 text-micro font-bold normal-case hover:bg-[var(--color-hover)]',
  fold: 'flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-ink-subtle)] hover:bg-[var(--color-hover)]',
  foldIcon: 'h-3.5 w-3.5 transition-transform duration-[var(--motion-duration-fast)]',
  foldIconClosed: '-rotate-90',
  question: 'font-bold [overflow-wrap:anywhere]',
  questionFolded: 'truncate font-bold',
  choices: 'flex flex-col gap-1',
  choice:
    'relative flex items-center gap-2 overflow-hidden rounded-[var(--radius-sm)] bg-[var(--color-hover)] px-2 py-1.5',
  choiceFill:
    'absolute inset-y-0 left-0 transition-[width] duration-[var(--motion-duration-panel)]',
  choiceFillRest: 'bg-[var(--color-brand-600)]/30',
  choiceFillTop: 'bg-[var(--color-brand-600)]/60',
  choiceName: 'relative min-w-0 flex-1 truncate font-medium',
  choiceVotes: 'relative shrink-0 text-xs text-[var(--color-ink-subtle)] tabular-nums',
  choiceShare: 'relative w-10 shrink-0 text-right font-bold tabular-nums',
  foot: 'flex items-center justify-between text-xs text-[var(--color-ink-subtle)] tabular-nums',
  form: 'flex flex-col gap-4',
  field: 'flex flex-col gap-1.5',
  label: 'text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  choiceRow: 'flex items-center gap-2',
  addChoice:
    'rounded-[var(--radius-md)] border border-dashed border-[var(--color-border-strong)] px-3 py-2 text-sm font-medium text-[var(--color-ink-subtle)] hover:bg-[var(--color-hover)]',
  durations: 'flex flex-wrap gap-1.5',
  duration: 'rounded-[var(--radius-full)] px-3 py-1.5 text-sm font-medium',
  durationOff: 'bg-[var(--color-hover)]',
  durationOn: 'bg-[var(--color-brand-600)] text-[var(--color-on-brand)]',
  pointsRow: 'flex items-center justify-between gap-3',
  pointsLabel: 'text-sm font-medium',
  denied: 'text-body',
  // Ten outcomes stay inside the banner
  outcomes: 'flex max-h-48 flex-col gap-1 overflow-y-auto',
  choicePick:
    'w-full text-left ring-[var(--color-brand-600)] ring-inset hover:ring-2 focus-visible:ring-2',
  actions: 'flex flex-wrap items-center justify-end gap-1.5',
  confirm: 'flex flex-col gap-1.5 font-medium',
  hint: 'mr-auto text-xs font-medium',
} as const
