import exercises from '@/configurations/system/exercises.json'
import { readInteger } from '@/declarations/configurations/readers'

/**
 * Interview exercises
 * @type {Record<string, number>}
 */

export const EXERCISE_SETTINGS = {
  linkTtlMinutes: readInteger(exercises.linkTtlMinutes, {
    path: 'system/exercises.linkTtlMinutes',
    fallback: 120,
    min: 5,
  }),
  maxPlays: readInteger(exercises.maxPlays, {
    path: 'system/exercises.maxPlays',
    fallback: 3,
    min: 1,
  }),
  revealMs: readInteger(exercises.revealMs, {
    path: 'system/exercises.revealMs',
    fallback: 1600,
    min: 400,
  }),
  shuffleMs: readInteger(exercises.shuffleMs, {
    path: 'system/exercises.shuffleMs',
    fallback: 1000,
    min: 0,
  }),
  shuffleStepMs: readInteger(exercises.shuffleStepMs, {
    path: 'system/exercises.shuffleStepMs',
    fallback: 90,
    min: 30,
  }),
  sceneLineMs: readInteger(exercises.sceneLineMs, {
    path: 'system/exercises.sceneLineMs',
    fallback: 2200,
    min: 500,
  }),
  defaultStepSeconds: readInteger(exercises.defaultStepSeconds, {
    path: 'system/exercises.defaultStepSeconds',
    fallback: 30,
    min: 5,
  }),
  pollSeconds: readInteger(exercises.pollSeconds, {
    path: 'system/exercises.pollSeconds',
    fallback: 6,
    min: 2,
  }),
} as const
