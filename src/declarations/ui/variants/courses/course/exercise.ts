import { NEST_QUOTE } from '@/declarations/ui/nest'
import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'
import { COURSE_READ } from '@/declarations/ui/variants/courses/course/player'

/**
 * Exercises
 * @type {Record<string, string>}
 */

export const COURSE_EXERCISE = {
  frame:
    'flex flex-col gap-5 rounded-[var(--radius-xl)] border-2 border-[var(--color-border)] card-surface p-5 shadow-[var(--shadow-sm)] transition-colors sm:p-7',
  // No card around it: a heading, then its parts
  bare: 'flex flex-col gap-8',
  bareTitle: COURSE_READ.heading,
  framePassed: 'border-[var(--color-success)]',
  frameFailed: 'border-[var(--color-danger)]',
  head: 'flex items-center gap-3',
  headIcon: 'h-6 w-6 shrink-0 text-[var(--color-ink-accent)]',
  kind: PROPERTY_LABEL,
  title: 'text-xl font-bold tracking-tight text-balance',
  body: 'flex flex-col gap-6',
  foot: 'flex flex-wrap items-center gap-3',
  result: 'flex items-center gap-3 rounded-[var(--radius-md)] px-4 py-3 text-sm font-bold',
  resultPassed: 'bg-[var(--color-success-soft)] text-[var(--color-success)]',
  resultFailed: 'bg-[var(--color-danger-soft)] text-[var(--color-danger)]',
  resultIcon: 'h-5 w-5 shrink-0',
  pop: 'course-pop',
  shake: 'course-shake',
  explanation: 'text-sm leading-relaxed text-[var(--color-ink-subtle)]',
  prompt: 'text-base leading-relaxed font-semibold',
  question: 'flex flex-col gap-3',
  choices: 'flex flex-col gap-2',
  choice:
    'flex w-full items-start gap-3 rounded-[var(--radius-md)] border-2 border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-left text-sm font-medium transition-[border-color,transform,background-color] hover:-translate-y-px hover:border-[var(--color-border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] disabled:pointer-events-none',
  choicePicked: 'border-[var(--color-brand-600)] bg-[var(--color-brand-50)]',
  choiceRight: 'border-[var(--color-success)] bg-[var(--color-success-soft)]',
  choiceWrong: 'border-[var(--color-danger)] bg-[var(--color-danger-soft)]',
  choiceMark:
    'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-current text-[var(--color-ink-subtle)]',
  choiceRadio: 'rounded-full',
  choiceBox: 'rounded-[var(--radius-sm)]',
  fill: 'text-base leading-[2.6]',
  hole: 'mx-1 inline-block min-w-28 rounded-[var(--radius-sm)] border-2 border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] px-2 py-0.5 text-center text-sm font-bold focus:border-solid focus:border-[var(--color-ink-subtle)] focus:outline-none',
  holeRight: 'border-solid border-[var(--color-success)] bg-[var(--color-success-soft)]',
  holeWrong: 'border-solid border-[var(--color-danger)] bg-[var(--color-danger-soft)]',
  bank: 'flex flex-wrap items-center gap-2',
  bankWord: 'rounded-full bg-[var(--color-surface-sunken)] px-3 py-1 text-xs font-bold',
  sortBoard: 'grid grid-cols-1 gap-4 sm:grid-cols-2',
  bucket:
    'flex min-h-32 flex-col gap-2 rounded-[var(--radius-lg)] border-2 border-dashed border-[var(--color-border-strong)] p-3 transition-colors',
  bucketOver: 'border-solid border-[var(--color-brand-600)] bg-[var(--color-brand-50)]',
  bucketTitle: PROPERTY_LABEL,
  pool: 'flex min-h-14 flex-wrap gap-2 rounded-[var(--radius-lg)] bg-[var(--color-surface-sunken)] p-3',
  chip: 'cursor-grab select-none rounded-full border-2 border-[var(--color-border)] bg-[var(--color-surface-raised)] px-4 py-2 text-sm font-semibold shadow-[var(--shadow-sm)] transition-transform hover:-translate-y-0.5 active:cursor-grabbing',
  chipHeld: 'border-[var(--color-brand-600)] ring-2 ring-[var(--color-pick)]',
  chipRight: 'border-[var(--color-success)]',
  chipWrong: 'border-[var(--color-danger)]',
  orderList: 'flex flex-col gap-2',
  orderRow:
    'flex items-center gap-3 rounded-[var(--radius-md)] border-2 border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-sm font-semibold',
  orderIndex:
    'flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-sunken)] text-xs font-bold tabular-nums',
  orderLabel: 'min-w-0 flex-1',
  orderMoves: 'flex items-center gap-1',
  simContext: 'text-sm leading-relaxed text-[var(--color-ink-subtle)]',
  simStage: 'flex flex-col gap-8',
  simStep: 'flex flex-col gap-4',
  simCount: PROPERTY_LABEL,
  simOptions: 'flex flex-col gap-2',
  feedback: 'flex items-start gap-3 rounded-[var(--radius-md)] px-4 py-3 text-sm leading-relaxed',
  open: 'min-h-28 w-full resize-y rounded-[var(--radius-md)] border-2 border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-sm leading-relaxed focus:border-[var(--color-ink-subtle)] focus:outline-none',
  expert: `${NEST_QUOTE} text-sm leading-relaxed`,
  expertLabel: `${PROPERTY_LABEL} mb-1 block text-[var(--color-brand-800)]`,
  command:
    'w-full rounded-[var(--radius-md)] border-2 border-[var(--discord-code-border)] bg-[var(--discord-background)] px-4 py-3 font-[family-name:var(--font-mono)] text-sm text-[var(--discord-text)] placeholder:text-[var(--discord-muted)] focus:border-[var(--discord-blurple)] focus:outline-none',
  hint: 'text-sm text-[var(--color-ink-subtle)] italic',
} as const
