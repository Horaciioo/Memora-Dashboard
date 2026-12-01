import gestures from '@/configurations/system/gestures.json'
import { readInteger } from '@/declarations/configurations/readers'
import { readNumber } from '@/declarations/configurations/settings/shared'

/**
 * Gesture and scroll tuning
 * @type {Record<string, number>}
 */

export const GESTURE_SETTINGS = {
  swipeRatio: readNumber(gestures.swipeRatio, 0.18),
  flingVelocity: readNumber(gestures.flingVelocity, 0.5),
  startSlopPx: readInteger(gestures.startSlopPx, {
    path: 'system/gestures.startSlopPx',
    fallback: 8,
    min: 0,
  }),
  barSolidAfterPx: readInteger(gestures.barSolidAfterPx, {
    path: 'system/gestures.barSolidAfterPx',
    fallback: 8,
    min: 0,
  }),
  barHideAfterPx: readInteger(gestures.barHideAfterPx, {
    path: 'system/gestures.barHideAfterPx',
    fallback: 120,
    min: 0,
  }),
  barDirectionDeltaPx: readInteger(gestures.barDirectionDeltaPx, {
    path: 'system/gestures.barDirectionDeltaPx',
    fallback: 6,
    min: 0,
  }),
  countUpMs: readInteger(gestures.countUpMs, {
    path: 'system/gestures.countUpMs',
    fallback: 900,
    min: 0,
  }),
  readingLineRatio: readNumber(gestures.readingLineRatio, 0.3),
  tiltDegrees: readNumber(gestures.tiltDegrees, 7),
  tiltPerspectivePx: readInteger(gestures.tiltPerspectivePx, {
    path: 'system/gestures.tiltPerspectivePx',
    fallback: 900,
    min: 1,
  }),
} as const
