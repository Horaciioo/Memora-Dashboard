'use client'

import { useSearchParams } from 'next/navigation'
import { useState } from 'react'

import { Tabs } from '@/components/elements/navigation/Tabs'
import { CoursesTab } from '@/composites/academy/junior/progress/CoursesTab'
import { SkillsTab } from '@/composites/academy/junior/progress/SkillsTab'
import { ValidationsTab } from '@/composites/academy/junior/progress/ValidationsTab'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { GUIDE_PARAMS } from '@/declarations/academy/guides'
import { FILE_BOX } from '@/declarations/ui/variants'

// Subjects in display order
const SUBJECTS = [
  { value: 'courses', label: ACADEMY_COPY.subjectCourses, icon: 'academy', Panel: CoursesTab },
  { value: 'checks', label: ACADEMY_COPY.subjectChecks, icon: 'confirm', Panel: ValidationsTab },
  { value: 'skills', label: ACADEMY_COPY.tabCompetences, icon: 'skill', Panel: SkillsTab },
] as const

/**
 * One sub tab per subject
 * @return {JSX.Element}
 */

export const ProgressTab = () => {
  const guide = useSearchParams().get(GUIDE_PARAMS.guide)
  // Skills walkthrough needs its panel
  const [subject, setSubject] = useState<string>(guide === 'fsiSkills' ? 'skills' : 'courses')
  const { Panel } = SUBJECTS.find((entry) => entry.value === subject) ?? SUBJECTS[0]

  return (
    <div className={FILE_BOX.stack}>
      <Tabs
        items={[...SUBJECTS]}
        value={subject}
        onChange={setSubject}
        label={ACADEMY_COPY.tabProgress}
        centered
      />
      <Panel />
    </div>
  )
}
