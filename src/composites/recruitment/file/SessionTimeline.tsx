'use client'

import { Timeline, type TimelineItem } from '@/components/structures/data/timelines/Timeline'
import { Section } from '@/components/structures/page/Section'
import { AccountActivationStep } from '@/composites/onboarding/AccountActivationStep'
import { useRecruitmentState } from '@/composites/recruitment/file/RecruitmentFileContext'
import { stepState } from '@/core/lib/recruitment/candidates/stepState'
import { ACCOUNT_ACTIVATION_COPY } from '@/declarations/onboarding/copy'
import { RECRUITMENT_COPY } from '@/declarations/recruitment/copy'
import { useMenu } from '@/managers/front-end'

/**
 * Session timeline across overview
 * @return {JSX.Element}
 */

export const SessionTimeline = () => {
  const { file, can, stepMenu, toggleStep, isStepMovable } = useRecruitmentState()
  const { contextMenu } = useMenu()
  const nextId = file.steps.find((step) => step.doneAt === null)?.id

  const items: TimelineItem[] = file.steps.map((step) => ({
    id: step.id,
    state: stepState(step, nextId),
    // Old rows keep their stored title
    title: step.emitsInvite ? ACCOUNT_ACTIVATION_COPY.title : step.title,
    onSelect: isStepMovable(step) ? () => toggleStep(step) : undefined,
    onContextMenu: contextMenu(stepMenu(step), step.title),
    children: step.emitsInvite && (
      <AccountActivationStep
        activation={file.activation}
        isSaving={file.isSaving}
        canManage={can.manageLinks}
        onActivate={file.activateAccounts}
      />
    ),
  }))

  return (
    <Section title={RECRUITMENT_COPY.timelineTitle} raised>
      <Timeline dashed label={RECRUITMENT_COPY.timelineTitle} items={items} />
    </Section>
  )
}
