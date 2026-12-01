import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Planned live workspace
 * @type {Record<string, string>}
 */

export const LIVE_PREPARATION = {
  root: 'flex flex-col gap-4',
  grid: 'grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.45fr)_minmax(0,1fr)]',
  card: 'flex min-w-0 flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface p-5 shadow-[var(--shadow-sm)]',
  title: PROPERTY_LABEL,
  instructions: 'min-h-36 text-sm leading-relaxed',
  instructionsEmpty: 'text-sm text-[var(--color-ink-subtle)] italic',
} as const

/**
 * Instructions screen read before the Mod View
 * @type {Record<string, string>}
 */

export const LIVE_GATE = {
  screen: 'flex min-h-0 flex-1 flex-col',
  head: 'flex flex-col gap-1',
  title: 'text-2xl font-bold tracking-tight',
  lead: 'text-sm text-[var(--color-ink-subtle)]',
  body: 'mx-auto flex w-full max-w-2xl flex-col gap-6',
  stepper: 'flex min-w-0 items-center gap-2 border-b border-[var(--color-border)] pb-4',
  step: 'flex shrink-0 items-center gap-2 rounded-full border-2 border-transparent py-0.5 pr-3 pl-0.5 text-xs font-semibold text-[var(--color-ink-subtle)]',
  // Outline around the current step
  stepActive: 'border-[var(--color-ink)] text-[var(--color-ink)]',
  // Past step struck through
  stepDone: 'text-[var(--color-ink-subtle)] line-through',
  stepNumber:
    'flex size-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold',
  stepNumberDone: 'border-transparent bg-[var(--color-success)] text-[var(--color-on-solid)]',
  stepGlyph: 'size-3.5',
  // Phone: only the current step keeps its name
  stepName: 'hidden whitespace-nowrap sm:inline',
  stepNameOn: 'inline',
  stepLine: 'h-px min-w-2 flex-1 bg-[var(--color-border-strong)]',
  stepLineDone: 'bg-[var(--color-success)]',
  heading: 'text-section font-bold tracking-tight text-[var(--color-ink)]',
  side: 'flex min-w-0 flex-col gap-6',
  // Two boxes in one row
  pair: 'contents sm:grid sm:grid-cols-2 sm:gap-3',
  // Every box of a section, one gap between them
  boxes: 'flex min-w-0 flex-col gap-3',
  group: 'flex min-w-0 flex-col gap-3',
  label: PROPERTY_LABEL,
  people: 'flex min-w-0 flex-wrap items-center gap-y-2 -space-x-2',
  // Moderators then Juniors on one line
  split: 'flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2',
  // Thin line, as tall as a portrait
  splitLine: 'h-10 w-px shrink-0 bg-[var(--color-border-strong)]',
  portrait: 'ring-2 ring-[var(--color-surface-raised)]',
  // Inner box, one per group
  groupBox:
    'flex min-w-0 flex-col gap-3 rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface p-5 shadow-[var(--shadow-md)]',
  creator: 'text-xl leading-tight font-bold tracking-tight',
  divider: 'h-px w-full bg-[var(--color-border)]',
  instructions: 'flex min-w-0 flex-col gap-3',
  // Only the text of the instructions, shadowed like a course box
  instructionsBox:
    'min-w-0 rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface p-5 shadow-[var(--shadow-md)]',
  presence: 'mt-6 flex flex-col gap-3 border-t border-[var(--color-border)] pt-6',
  choices: 'grid grid-cols-1 gap-3 sm:grid-cols-2',
  choice:
    'rounded-[var(--radius-lg)] px-4 py-4 text-center text-sm font-bold text-[var(--color-on-solid)] transition-[filter,opacity] hover:brightness-90 focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  choiceSuccess: 'bg-[var(--color-success)]',
  choiceDanger: 'bg-[var(--color-danger)]',
  choiceNeutral:
    'border border-[var(--color-border-strong)] bg-[var(--color-background)] !text-[var(--color-ink)]',
  choicesStacked: 'sm:grid-cols-1',
  choiceTag: 'mt-1 block text-xs font-semibold opacity-90',
  // Centered box: drawn figure with its check, the sentence, then the edit button
  answeredBlock:
    'mx-auto mt-6 flex w-full max-w-md flex-col items-center gap-4 rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface px-6 py-6 text-center shadow-[var(--shadow-md)]',
  answeredFigure: 'relative inline-flex',
  answered: 'text-sm',
  answeredGlyph: 'size-14',
  answeredBadge: 'absolute -right-1 -bottom-1 size-6',
  // The other one steps back once a pick is made
  choiceMuted: 'opacity-50',
  choiceOn:
    'ring-2 ring-[var(--color-ink)] ring-offset-2 ring-offset-[var(--color-surface-raised)]',
  footer: 'flex justify-end border-t border-[var(--color-border)] pt-5',
} as const

/**
 * Bubble telling a live just started
 * @type {Record<string, string>}
 */

export const LIVE_STARTED_BUBBLE = {
  // Pill beside the entry, one shadow over pill and tip
  root: 'rail-reset nudge-enter absolute top-1/2 left-full z-50 ml-3 -translate-y-1/2 cursor-pointer rounded-full bg-[var(--color-surface-raised)] px-4 py-2 text-left text-caption font-semibold whitespace-nowrap text-[var(--color-ink)] [filter:drop-shadow(0_0_0.5px_rgb(0_0_0/0.3))_drop-shadow(0_0.5rem_1rem_rgb(0_0_0/0.14))] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  tail: 'pointer-events-none absolute top-1/2 -left-[0.5625rem] h-[1.125rem] w-3 -translate-y-1/2 text-[var(--color-surface-raised)]',
} as const
