import tour from '@/configurations/system/tour.json'
import { readInteger } from '@/declarations/configurations/readers'

/**
 * First visit timings and spotlight sizes
 * @type {{ newcomerDays: number, typingMsPerChar: number, typingMinMs: number, typingMaxMs: number, sendPauseMs: number, loadingMs: number, demoStepMs: number, demoBeats: number, stageHoldMs: number, sealMs: number, paneInsetPx: number, photoSharePercent: number, ringPaddingPx: number, bubbleGapPx: number, bubbleWidthPx: number, bubbleHeightPx: number, minAgeYears: number, maxAgeYears: number, graceMs: number }}
 */

export const TOUR_SETTINGS = {
  newcomerDays: readInteger(tour.newcomerDays, {
    path: 'system/tour.newcomerDays',
    fallback: 14,
    min: 1,
  }),
  typingMsPerChar: readInteger(tour.typingMsPerChar, {
    path: 'system/tour.typingMsPerChar',
    fallback: 28,
    min: 1,
  }),
  typingMinMs: readInteger(tour.typingMinMs, {
    path: 'system/tour.typingMinMs',
    fallback: 600,
    min: 0,
  }),
  typingMaxMs: readInteger(tour.typingMaxMs, {
    path: 'system/tour.typingMaxMs',
    fallback: 1800,
    min: 0,
  }),
  sendPauseMs: readInteger(tour.sendPauseMs, {
    path: 'system/tour.sendPauseMs',
    fallback: 350,
    min: 0,
  }),
  loadingMs: readInteger(tour.loadingMs, {
    path: 'system/tour.loadingMs',
    fallback: 3200,
    min: 0,
  }),
  demoStepMs: readInteger(tour.demoStepMs, {
    path: 'system/tour.demoStepMs',
    fallback: 1800,
    min: 200,
  }),
  demoBeats: readInteger(tour.demoBeats, {
    path: 'system/tour.demoBeats',
    fallback: 3,
    min: 1,
  }),
  stageHoldMs: readInteger(tour.stageHoldMs, {
    path: 'system/tour.stageHoldMs',
    fallback: 4000,
    min: 0,
  }),
  // Welcome seal before the dashboard
  sealMs: readInteger(tour.sealMs, {
    path: 'system/tour.sealMs',
    fallback: 2800,
    min: 0,
  }),
  paneInsetPx: readInteger(tour.paneInsetPx, {
    path: 'system/tour.paneInsetPx',
    fallback: 12,
    min: 0,
  }),
  photoSharePercent: readInteger(tour.photoSharePercent, {
    path: 'system/tour.photoSharePercent',
    fallback: 40,
    min: 20,
    max: 60,
  }),
  ringPaddingPx: readInteger(tour.ringPaddingPx, {
    path: 'system/tour.ringPaddingPx',
    fallback: 8,
    min: 0,
  }),
  bubbleGapPx: readInteger(tour.bubbleGapPx, {
    path: 'system/tour.bubbleGapPx',
    fallback: 16,
    min: 0,
  }),
  bubbleWidthPx: readInteger(tour.bubbleWidthPx, {
    path: 'system/tour.bubbleWidthPx',
    fallback: 352,
    min: 200,
  }),
  bubbleHeightPx: readInteger(tour.bubbleHeightPx, {
    path: 'system/tour.bubbleHeightPx',
    fallback: 220,
    min: 100,
  }),
  minAgeYears: readInteger(tour.minAgeYears, {
    path: 'system/tour.minAgeYears',
    fallback: 12,
    min: 0,
  }),
  maxAgeYears: readInteger(tour.maxAgeYears, {
    path: 'system/tour.maxAgeYears',
    fallback: 90,
    min: 1,
  }),
  graceMs: readInteger(tour.graceMs, {
    path: 'system/tour.graceMs',
    fallback: 700,
    min: 0,
  }),
}
