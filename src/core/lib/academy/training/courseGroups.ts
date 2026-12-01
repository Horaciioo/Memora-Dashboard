import { COURSE_COPY } from '@/declarations/academy/copy'
import type { CourseCard } from '@/types/training/courses'
import { TrainingStatuses } from '@/utils/constants/training/courses'

/**
 * Courses of track under heading
 * @typedef {Object} CourseGroup
 * @property {'indispensable' | 'secondary'} key - Track gathered
 * @property {string} title - Heading
 * @property {string} lead - What the track is for
 * @property {CourseCard[]} list - Its courses
 */

export interface CourseGroup {
  key: 'indispensable' | 'secondary'
  title: string
  lead: string
  list: CourseCard[]
}

/**
 * Gather courses under their track
 * @param {CourseCard[]} courses - Catalogue of a member
 * @return {CourseGroup[]} - Tracks with at least one course
 */

export const groupCourses = (courses: CourseCard[]): CourseGroup[] =>
  [
    {
      key: 'indispensable' as const,
      title: COURSE_COPY.indispensableTitle,
      lead: COURSE_COPY.indispensableLead,
      list: courses.filter((course) => course.track === 'indispensable'),
    },
    {
      key: 'secondary' as const,
      title: COURSE_COPY.secondaryTitle,
      lead: COURSE_COPY.secondaryLead,
      list: courses.filter((course) => course.track !== 'indispensable'),
    },
  ].filter((group) => group.list.length > 0)

// Course member can really take
const isOpen = (course: CourseCard): boolean =>
  !course.isLocked && !course.isUnavailable && !course.isTour

/**
 * Course member is on now
 * @param {CourseCard[]} courses - Catalogue of a member
 * @return {CourseCard | null} - Course in course
 */

export const currentCourse = (courses: CourseCard[]): CourseCard | null =>
  courses.find((course) => isOpen(course) && course.status === TrainingStatuses.InProgress) ??
  courses.find((course) => isOpen(course) && course.status !== TrainingStatuses.Done) ??
  null
