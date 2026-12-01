/**
 * Comparison of several played runs
 * @type {Record<string, string>}
 */

export const COMPARE_RUNS = {
  stage: 'flex flex-col gap-3',
  stageHead: 'flex flex-wrap items-center justify-between gap-3',
  stageLabel: 'text-sm font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  strip: 'grid grid-cols-1 gap-4 sm:grid-cols-3',
  thumb:
    'group relative flex flex-col gap-2 rounded-[var(--radius-xl)] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]',
  thumbFrame:
    'pointer-events-none relative block h-40 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] shadow-[var(--shadow-sm)] transition-transform group-hover:-translate-y-0.5',
  // The replica drawn small inside a thumbnail
  thumbScale: 'block w-[300%] origin-top-left scale-[0.3333]',
  thumbOpen: 'ring-2 ring-[var(--color-pick)]',
  thumbLabel: 'block text-center font-bold',
  enlarged: 'run-slide-in relative',
  replay:
    'absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 shadow-[var(--shadow-scene)]',
  picks: 'grid grid-cols-1 gap-3 sm:grid-cols-3',
  pick: 'justify-center',
  feedback:
    'course-erase-in rounded-[var(--radius-lg)] border-2 bg-[var(--color-surface)] px-4 py-3 text-sm',
  feedbackGood: 'border-[var(--color-apple-green)]',
  feedbackBad: 'border-[var(--color-apple-red)]',
} as const

/**
 * Choice game played in the replica
 * @type {Record<string, string>}
 */

export const BRANCHING = {
  stage: 'flex flex-col gap-4',
  prompt:
    'course-erase-in flex flex-col gap-3 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-scene)]',
  promptText: 'font-semibold',
  options: 'flex flex-wrap gap-3',
  path: 'flex flex-wrap gap-2 text-sm text-[var(--color-ink-subtle)]',
  pathStep: 'rounded-full border border-[var(--color-border)] px-3 py-1',
  ending:
    'course-erase-in flex flex-col gap-2 rounded-[var(--radius-xl)] border-2 bg-[var(--color-surface)] p-5 shadow-[var(--shadow-scene)]',
  endingGood: 'border-[var(--color-apple-green)]',
  endingBad: 'border-[var(--color-apple-red)]',
  endingTitle: 'text-lg font-bold',
} as const

/**
 * Folding block of a lesson
 * @type {Record<string, string>}
 */

export const DISCLOSURE = {
  root: 'group rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)]',
  summary:
    'flex cursor-pointer list-none items-center gap-3 px-5 py-4 font-bold text-[var(--color-apple-orange)] [&::-webkit-details-marker]:hidden',
  chevron:
    'h-4 w-4 transition-transform duration-[var(--motion-duration-base)] group-open:rotate-90',
  body: 'course-erase-in flex flex-col gap-4 border-t border-[var(--color-border)] px-5 py-4',
} as const
