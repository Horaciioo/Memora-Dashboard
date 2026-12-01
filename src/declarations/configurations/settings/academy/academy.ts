import academy from '@/configurations/system/academy.json'
import { readInteger } from '@/declarations/configurations/readers'

const weeksMax = readInteger(academy.weeksMax, {
  path: 'system/academy.weeksMax',
  fallback: 6,
  min: 1,
})

const stepOffsetMax = readInteger(academy.stepOffsetMax, {
  path: 'system/academy.stepOffsetMax',
  fallback: 60,
  min: 1,
})

const skillMaxPercent = readInteger(academy.skillMaxPercent, {
  path: 'system/academy.skillMaxPercent',
  fallback: 100,
  min: 1,
})

const skillStars = readInteger(academy.skillStars, {
  path: 'system/academy.skillStars',
  fallback: 5,
  min: 1,
})

const trainingMaxMinutes = readInteger(academy.trainingMaxMinutes, {
  path: 'system/academy.trainingMaxMinutes',
  fallback: 50,
  min: 1,
})

/**
 * Academy bounds
 * @type {{ exercisePassPercent: number, chatLineDelayMs: number, chatTypingMs: number, conversationLineMs: number, judgementLineMs: number, courseSampleOffenses: number, tourStepMs: number, tourBuildMs: number, orgBubbleMs: number, liveconCycleMs: number, ladderRungDelayMs: number, feedbackScale: number, ceremonyFillMs: number, ceremonySlamMs: number, ceremonyFlyMs: number, ceremonyConfetti: number, ceremonyBurstPx: number, revealStepMs: number, revealMaxSteps: number, maxLives: number, minObjectives: number, weeksMin: number, weeksMax: number, stepOffsetMin: number, stepOffsetMax: number, bonusMaxLives: number, skillMaxPercent: number, skillStars: number, trainingMinMinutes: number, trainingMaxMinutes: number, inviteExpiryDays: number, inviteMaxUses: number }}
 */

export const ACADEMY_SETTINGS = {
  weeksMax,
  stepOffsetMax,
  skillMaxPercent,
  skillStars,
  trainingMaxMinutes,
  trainingMinMinutes: readInteger(academy.trainingMinMinutes, {
    path: 'system/academy.trainingMinMinutes',
    fallback: 20,
    min: 1,
    max: trainingMaxMinutes,
  }),
  inviteExpiryDays: readInteger(academy.inviteExpiryDays, {
    path: 'system/academy.inviteExpiryDays',
    fallback: 14,
    min: 1,
  }),
  inviteMaxUses: readInteger(academy.inviteMaxUses, {
    path: 'system/academy.inviteMaxUses',
    fallback: 50,
    min: 1,
  }),
  maxLives: readInteger(academy.maxLives, {
    path: 'system/academy.maxLives',
    fallback: 13,
    min: 1,
  }),
  firstPeriodLives: readInteger(academy.firstPeriodLives, {
    path: 'system/academy.firstPeriodLives',
    fallback: 7,
    min: 1,
  }),
  secondPeriodLives: readInteger(academy.secondPeriodLives, {
    path: 'system/academy.secondPeriodLives',
    fallback: 6,
    min: 1,
  }),
  formJuniorsLimit: readInteger(academy.formJuniorsLimit, {
    path: 'system/academy.formJuniorsLimit',
    fallback: 200,
    min: 1,
  }),
  juniorLivesLimit: readInteger(academy.juniorLivesLimit, {
    path: 'system/academy.juniorLivesLimit',
    fallback: 60,
    min: 1,
  }),
  juniorAbsencesLimit: readInteger(academy.juniorAbsencesLimit, {
    path: 'system/academy.juniorAbsencesLimit',
    fallback: 30,
    min: 1,
  }),
  maxObjectives: readInteger(academy.maxObjectives, {
    path: 'system/academy.maxObjectives',
    fallback: 2,
    min: 0,
  }),
  thirdPeriodMinDays: readInteger(academy.thirdPeriodMinDays, {
    path: 'system/academy.thirdPeriodMinDays',
    fallback: 3,
    min: 1,
  }),
  thirdPeriodMaxDays: readInteger(academy.thirdPeriodMaxDays, {
    path: 'system/academy.thirdPeriodMaxDays',
    fallback: 30,
    min: 1,
  }),
  minObjectives: readInteger(academy.minObjectives, {
    path: 'system/academy.minObjectives',
    fallback: 2,
    min: 1,
  }),
  weeksMin: readInteger(academy.weeksMin, {
    path: 'system/academy.weeksMin',
    fallback: 4,
    min: 1,
    max: weeksMax,
  }),
  stepOffsetMin: readInteger(academy.stepOffsetMin, {
    path: 'system/academy.stepOffsetMin',
    fallback: -30,
    max: stepOffsetMax,
  }),
  bonusMaxLives: readInteger(academy.bonusMaxLives, {
    path: 'system/academy.bonusMaxLives',
    fallback: 4,
    min: 0,
  }),
  exercisePassPercent: readInteger(academy.exercisePassPercent, {
    path: 'system/academy.exercisePassPercent',
    fallback: 80,
    min: 1,
    max: 100,
  }),
  chatLineDelayMs: readInteger(academy.chatLineDelayMs, {
    path: 'system/academy.chatLineDelayMs',
    fallback: 900,
    min: 0,
  }),
  chatTypingMs: readInteger(academy.chatTypingMs, {
    path: 'system/academy.chatTypingMs',
    fallback: 700,
    min: 0,
  }),
  courseSampleOffenses: readInteger(academy.courseSampleOffenses, {
    path: 'system/academy.courseSampleOffenses',
    fallback: 3,
    min: 1,
  }),
  tourStepMs: readInteger(academy.tourStepMs, {
    path: 'system/academy.tourStepMs',
    fallback: 5200,
    min: 1000,
  }),
  tourBuildMs: readInteger(academy.tourBuildMs, {
    path: 'system/academy.tourBuildMs',
    fallback: 1400,
    min: 0,
  }),
  orgBubbleMs: readInteger(academy.orgBubbleMs, {
    path: 'system/academy.orgBubbleMs',
    fallback: 2600,
    min: 600,
  }),
  liveconCycleMs: readInteger(academy.liveconCycleMs, {
    path: 'system/academy.liveconCycleMs',
    fallback: 3800,
    min: 1000,
  }),
  judgementLineMs: readInteger(academy.judgementLineMs, {
    path: 'system/academy.judgementLineMs',
    fallback: 1800,
    min: 300,
  }),
  conversationLineMs: readInteger(academy.conversationLineMs, {
    path: 'system/academy.conversationLineMs',
    fallback: 2800,
    min: 500,
  }),
  ladderRungDelayMs: readInteger(academy.ladderRungDelayMs, {
    path: 'system/academy.ladderRungDelayMs',
    fallback: 420,
    min: 0,
  }),
  feedbackScale: readInteger(academy.feedbackScale, {
    path: 'system/academy.feedbackScale',
    fallback: 10,
    min: 2,
  }),
  ceremonyFillMs: readInteger(academy.ceremonyFillMs, {
    path: 'system/academy.ceremonyFillMs',
    fallback: 900,
    min: 0,
  }),
  ceremonySlamMs: readInteger(academy.ceremonySlamMs, {
    path: 'system/academy.ceremonySlamMs',
    fallback: 1600,
    min: 0,
  }),
  ceremonyFlyMs: readInteger(academy.ceremonyFlyMs, {
    path: 'system/academy.ceremonyFlyMs',
    fallback: 900,
    min: 0,
  }),
  ceremonyConfetti: readInteger(academy.ceremonyConfetti, {
    path: 'system/academy.ceremonyConfetti',
    fallback: 40,
    min: 0,
  }),
  ceremonyBurstPx: readInteger(academy.ceremonyBurstPx, {
    path: 'system/academy.ceremonyBurstPx',
    fallback: 340,
    min: 0,
  }),
  revealStepMs: readInteger(academy.revealStepMs, {
    path: 'system/academy.revealStepMs',
    fallback: 70,
    min: 0,
  }),
  revealMaxSteps: readInteger(academy.revealMaxSteps, {
    path: 'system/academy.revealMaxSteps',
    fallback: 12,
    min: 1,
  }),
}
