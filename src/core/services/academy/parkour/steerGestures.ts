import 'server-only'
import type { AcademyScope } from '@/core/services/academy/AcademyScope'
import {
  forceReviews,
  recountStages,
  remindReferents,
} from '@/core/services/academy/parkour/ParkourService/steer'
import { openSecondPeriodAnyway } from '@/core/services/academy/parkour/ParkourService/reviews'
import { STEERING_COPY } from '@/declarations/academy/steering'

/**
 * One admin gesture
 * @typedef {Object} SteerGesture
 * @property {string} summary - Line the journal keeps
 * @property {Function} run - Does it & returns the juniors touched
 */

interface SteerGesture {
  summary: string
  run: (sessionId: string, scope: AcademyScope, actorId: string) => Promise<number>
}

/**
 * Gestures by action name
 * @type {Record<string, SteerGesture>}
 */

export const STEER_GESTURES: Record<string, SteerGesture> = {
  secondPeriod: {
    summary: STEERING_COPY.summarySecondPeriod,
    run: async (sessionId, scope, actorId) => {
      await openSecondPeriodAnyway(sessionId, scope, actorId)

      return 0
    },
  },
  reviewOne: {
    summary: STEERING_COPY.summaryReviewOne,
    run: (sessionId, scope) => forceReviews(sessionId, 'reviewOne', scope),
  },
  reviewTwo: {
    summary: STEERING_COPY.summaryReviewTwo,
    run: (sessionId, scope) => forceReviews(sessionId, 'reviewTwo', scope),
  },
  remind: {
    summary: STEERING_COPY.summaryRemind,
    run: remindReferents,
  },
  recount: {
    summary: STEERING_COPY.summaryRecount,
    run: async (sessionId, scope) => {
      await recountStages(sessionId, scope)

      return 0
    },
  },
}
