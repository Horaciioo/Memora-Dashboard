'use client'

import Link from '@/components/elements/navigation/AppLink'

import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { Status } from '@/components/elements/display/Status'
import { PeriodTimeline } from '@/components/structures/data/timelines/PeriodTimeline'
import { PromotionStepActions } from '@/composites/academy/timeline/PromotionStepActions'
import { toPeriodGroups } from '@/composites/academy/timeline/toPeriodGroups'
import { useSessionState } from '@/composites/academy/session/SessionFileContext'
import { usePlacementDrag } from '@/composites/academy/timeline/usePlacementDrag'
import type { MilestoneState } from '@/core/lib/academy/journey/parkourTimeline'
import { resolvePromotion } from '@/core/lib/academy/journey/promotionTimeline'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { STEP_OWNER_REGISTRY } from '@/declarations/academy/registries'
import { STEERING_COPY } from '@/declarations/academy/steering'
import { TIMELINE_COPY } from '@/declarations/academy/timeline'
import type { PimPeriodName } from '@/declarations/academy/timeline'
import { ROUTES } from '@/declarations/navigation'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import { PARKOUR_STEP, RECORD_LABEL } from '@/declarations/ui/variants'
import type { StepOwnerName } from '@/utils/constants/access/hierarchy'
import { FINISHED_RECRUITMENT_STATUSES } from '@/utils/constants/organisation/recruitment'
import { AcademySessionStatuses } from '@/utils/constants/training/academy'

/**
 * Moment of the promotion
 * @typedef {Object} PromotionMoment
 */

interface PromotionMoment {
  key: string
  period: PimPeriodName
  state: MilestoneState
  icon: IconName
  label: string
  lead: string
  owner: StepOwnerName | null
  here: string[]
}

/**
 * Promotion journey in periods
 * @return {JSX.Element}
 */

export const PromotionTimeline = () => {
  const { detail, session, periods, can } = useSessionState()
  const movable = can.lead && detail.summary.status === AcademySessionStatuses.Running
  const drag = usePlacementDrag(movable)
  const { recruitment } = detail.summary
  const byId = new Map(session.juniors.map((junior) => [junior.id, junior]))
  const recruitmentOver = recruitment && FINISHED_RECRUITMENT_STATUSES.includes(recruitment.status)

  const moments: PromotionMoment[] = [
    ...(recruitment
      ? [
          {
            key: 'recruitment',
            period: 'preparation' as const,
            state: recruitmentOver ? ('done' as const) : ('current' as const),
            icon: 'recruitment' as const,
            label: TIMELINE_COPY.recruitmentLabel,
            lead: recruitmentOver
              ? TIMELINE_COPY.recruitmentOver
              : TIMELINE_COPY.recruitmentRunning,
            owner: null,
            here: [],
          },
        ]
      : []),
    ...resolvePromotion(session.juniors).map(({ milestone, state, here }) => ({
      key: milestone.key,
      period: milestone.period,
      state,
      icon: milestone.icon,
      label: milestone.label,
      lead: milestone.lead,
      owner: milestone.owner,
      here,
    })),
  ]

  return (
    <>
      {movable && <p className={PARKOUR_STEP.hint}>{STEERING_COPY.dragHint}</p>}
      <PeriodTimeline
        label={ACADEMY_COPY.tabTimeline}
        groups={toPeriodGroups(
          moments,
          (moment) => ({
            id: moment.key,
            state: moment.state,
            icon: moment.icon,
            title: moment.label,
            lead: moment.lead,
            ...drag.target(moment.key, moment.here),
            aside: (
              <Status
                label={
                  moment.owner ? STEP_OWNER_REGISTRY.label(moment.owner) : TIMELINE_COPY.automatic
                }
                tone="neutral"
              />
            ),
            children: (
              <>
                {moment.key === 'recruitment' && recruitment && (
                  <Link
                    href={ROUTES.recruitment(recruitment.id)}
                    className="text-sm font-semibold underline"
                  >
                    {recruitment.name}
                  </Link>
                )}
                {moment.here.length > 0 && (
                  <span className="flex flex-wrap gap-x-4 gap-y-2">
                    {moment.here.map((id) => {
                      const junior = byId.get(id)!

                      return (
                        <Link
                          key={id}
                          href={ROUTES.junior(detail.summary.id, id)}
                          className={RECORD_LABEL.row}
                          {...drag.chip(id, junior.phase)}
                        >
                          <Avatar name={junior.displayName} src={junior.avatarUrl} size="xs" />
                          <span className={RECORD_LABEL.name}>{junior.displayName}</span>
                        </Link>
                      )
                    })}
                  </span>
                )}
                <PromotionStepActions stepKey={moment.key} here={moment.here} />
              </>
            ),
          }),
          periods
        )}
      />
    </>
  )
}
