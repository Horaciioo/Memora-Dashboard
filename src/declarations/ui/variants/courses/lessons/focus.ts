import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'
import { COURSE_PANEL } from '@/declarations/ui/variants/courses/course/player'
import { COURSE_FLOAT } from '@/declarations/ui/variants/courses/lessons/float'

/**
 * One part of the Mod View explained on its own
 * @type {Record<string, string>}
 */

export const COURSE_FOCUS = {
  root: 'course-wide py-12',
  // Intro on top, then tabs beside the visual and its words
  column: 'mx-auto flex w-full max-w-6xl flex-col gap-10',
  layout: 'grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-[18rem_minmax(0,1fr)]',
  tabs: 'flex flex-col gap-0.5 lg:justify-center',
  stage: `min-w-0 ${COURSE_FLOAT}`,
  // Under the visual, as tall as its words need
  note: `flex flex-col gap-4 ${COURSE_PANEL} p-5 sm:p-6 lg:col-start-2`,
  noteTitle: PROPERTY_LABEL,
  points: 'flex flex-col gap-3 text-lg leading-relaxed',
} as const
