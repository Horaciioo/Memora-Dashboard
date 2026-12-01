import { COURSE_PANEL } from '@/declarations/ui/variants/courses/course/player'
import { COURSE_FLOAT } from '@/declarations/ui/variants/courses/lessons/float'

/**
 * Case study played in the Mod View
 * @type {Record<string, string>}
 */

export const COURSE_SCENE = {
  context: `mx-auto w-full max-w-6xl ${COURSE_PANEL} p-6 text-lg leading-relaxed sm:p-8`,
  // The whole exercise breaks out, its parts share one centred width
  wide: 'course-wide py-16',
  // Context, stage and questions, well apart
  flow: 'flex flex-col gap-14',
  column: 'w-full',
  // Reading width, the stage may go wider
  narrow: 'mx-auto flex w-full max-w-6xl flex-col gap-5',
  stage: COURSE_FLOAT,
  controls: 'flex flex-wrap items-center gap-3',
  questions: `mx-auto flex w-full max-w-6xl flex-col gap-8 ${COURSE_PANEL} p-6 sm:p-8`,
  pager: 'flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-6',
  pagerCount: 'text-sm font-bold text-[var(--color-ink-subtle)] tabular-nums',
} as const
