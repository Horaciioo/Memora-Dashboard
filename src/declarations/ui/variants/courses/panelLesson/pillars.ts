import { COURSE_PANEL } from '@/declarations/ui/variants/courses/course/player'
import { LAYER_CARD } from '@/declarations/ui/variants/courses/panelLesson/shared'

/**
 * Two cards sliding over each other
 * @type {Record<string, string>}
 */

export const COURSE_PILLARS = {
  root: 'flex flex-col gap-8',
  text: `${COURSE_PANEL} p-5 sm:p-6`,
  stage: 'relative flex flex-col gap-5 md:block md:h-[26rem]',
  card: `${LAYER_CARD} flex flex-col gap-3 p-6 md:absolute md:w-[60%]`,
  first: 'md:top-0 md:left-0 md:z-10',
  second: 'md:right-0 md:bottom-0 md:z-20',
  // Piled in the middle, then apart and slightly askew
  firstHidden: 'md:translate-x-[30%]',
  secondHidden: 'md:-translate-x-[30%]',
  firstShown: 'md:-rotate-1 hover:rotate-0',
  secondShown: 'md:rotate-1 hover:rotate-0',
  head: 'flex items-center gap-3',
  chip: 'grid size-11 shrink-0 place-items-center rounded-[var(--radius-lg)]',
  icon: 'size-6',
  label: 'text-xl font-bold tracking-tight',
  body: 'text-lg leading-relaxed',
} as const
