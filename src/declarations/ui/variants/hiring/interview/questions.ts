import { NEST_QUOTE } from '@/declarations/ui/nest'
import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Question body with guidance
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
