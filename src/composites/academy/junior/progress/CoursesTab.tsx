'use client'

import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { Section } from '@/components/structures/page/Section'
import { DoneCourses } from '@/composites/academy/junior/progress/DoneCourses'
import { useJuniorState } from '@/composites/academy/junior/JuniorFileContext'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { GUIDE_BEACONS } from '@/declarations/academy/guides'
import { BEACON_ATTRIBUTE } from '@/declarations/ui/decor/beacons'
import { TrainingStatuses } from '@/utils/constants/training/courses'

/**
 * Courses the junior finished
 * @return {JSX.Element}
 */

export const CoursesTab = () => {
  const { courses } = useJuniorState()
  const done = courses.filter((course) => course.status === TrainingStatuses.Done)

  return (
    <div {...{ [BEACON_ATTRIBUTE]: GUIDE_BEACONS.fsiTrainings }}>
      <Section title={ACADEMY_COPY.doneCoursesTitle} bare>
        {done.length === 0 ? (
          <EmptyState
            figure="academy"
            title={ACADEMY_COPY.myTrainingsEmptyTitle}
            description={ACADEMY_COPY.doneCoursesEmpty}
          />
        ) : (
          <DoneCourses courses={done} />
        )}
      </Section>
    </div>
  )
}
