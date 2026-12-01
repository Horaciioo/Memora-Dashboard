import { NEST_QUOTE } from '@/declarations/ui/nest'
import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Questionnaire planner of a recruitment session
 * @type {Record<string, string>}
 */

export const QUESTION_PLAN = {
  root: 'flex flex-col gap-12',
  part: 'flex flex-col gap-5',
  partHead: 'flex max-w-3xl flex-col gap-2',
  partNumber: 'font-mono text-xs tracking-wide text-[var(--color-ink-accent)] uppercase',
  partTitle: 'text-3xl font-bold tracking-tight',
  partLead: 'text-sm leading-relaxed text-[var(--color-ink-subtle)]',
  section: 'flex flex-col',
  sectionTitle: `${PROPERTY_LABEL} pb-2`,
  // One question, a click picks it
  row: 'group flex w-full cursor-pointer items-start gap-4 border-b border-[var(--color-border)] py-4 text-left transition-colors first:border-t hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  rowLocked: 'cursor-default hover:bg-transparent',
  // Bare check
  pick: 'mt-0.5 flex size-6 shrink-0 cursor-pointer items-center justify-center text-[var(--color-border-strong)] transition-colors disabled:cursor-default',
  pickOn: 'text-[var(--color-ink-accent)]',
  body: 'flex min-w-0 flex-1 flex-col gap-1',
  prompt: 'font-semibold',
  promptOff: 'font-medium text-[var(--color-ink-subtle)]',
  hint: 'text-sm text-[var(--color-ink-subtle)]',
  meta: 'flex shrink-0 flex-col items-end gap-1 text-xs text-[var(--color-ink-subtle)]',
  mandatory: 'font-bold text-[var(--color-danger)]',
  choice: 'font-medium',
  more: 'self-start cursor-pointer text-xs font-semibold text-[var(--color-ink-subtle)] underline-offset-4 hover:underline',
  detail: 'mt-3',
  toolbar: 'flex flex-wrap items-center justify-between gap-3',
  duration: 'text-sm text-[var(--color-ink-subtle)]',
} as const

/**
 * Body of a question: what to say, what to look for, how to dig
 * @type {Record<string, string>}
 */

export const QUESTION_BODY = {
  root: 'flex flex-col gap-1 text-sm',
  fold: 'question-fold group border-t border-[var(--color-border)] py-2 first:border-t-0',
  foldHead:
    'flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase marker:hidden hover:text-[var(--color-ink)] [&::-webkit-details-marker]:hidden',
  foldChevron: 'h-4 w-4 transition-transform group-open:rotate-90',
  foldBody: 'flex flex-col gap-3 pt-3',
  say: `${NEST_QUOTE} text-[var(--color-ink)] italic`,
  hint: 'text-[var(--color-ink-subtle)]',
  label: PROPERTY_LABEL,
  block: 'flex flex-col gap-2',
  list: 'flex flex-col gap-1.5 pl-5 [&>li]:list-disc',
  group:
    'flex flex-col gap-1 border-t border-[var(--color-border)] pt-3 first:border-t-0 first:pt-0',
  steps: 'flex flex-col gap-2.5 pl-5 [&>li]:list-decimal',
  pause: 'ml-2 text-xs text-[var(--color-ink-subtle)] italic',
  branch: 'flex flex-col gap-2 rounded-[var(--radius-md)] bg-[var(--color-surface-sunken)] p-3',
  branchWhen: 'text-xs font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  scenario:
    'rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4',
  documents: 'flex flex-wrap gap-x-5 gap-y-2',
  document: 'font-semibold text-[var(--color-ink-accent)] underline-offset-4 hover:underline',
} as const
