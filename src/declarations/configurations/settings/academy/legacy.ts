import legacy from '@/configurations/system/legacy.json'
import { readInteger } from '@/declarations/configurations/readers'

/**
 * Legacy track: points
 * @type {{ modulePoints: number, modulesToPass: number, pointsToPass: number, modulePassPoints: number, evaluatorSharePercent: number, minWeeks: number, maxWeeks: number }}
 */

export const LEGACY_SETTINGS = {
  modulePoints: readInteger(legacy.modulePoints, {
    path: 'system/legacy.modulePoints',
    fallback: 100,
    min: 1,
  }),
  modulesToPass: readInteger(legacy.modulesToPass, {
    path: 'system/legacy.modulesToPass',
    fallback: 2,
    min: 1,
  }),
  pointsToPass: readInteger(legacy.pointsToPass, {
    path: 'system/legacy.pointsToPass',
    fallback: 230,
    min: 1,
  }),
  modulePassPoints: readInteger(legacy.modulePassPoints, {
    path: 'system/legacy.modulePassPoints',
    fallback: 70,
    min: 1,
  }),
  // Share of a module total given by the evaluator
  evaluatorSharePercent: readInteger(legacy.evaluatorSharePercent, {
    path: 'system/legacy.evaluatorSharePercent',
    fallback: 40,
    min: 0,
    max: 100,
  }),
  minWeeks: readInteger(legacy.minWeeks, {
    path: 'system/legacy.minWeeks',
    fallback: 3,
    min: 1,
  }),
  maxWeeks: readInteger(legacy.maxWeeks, {
    path: 'system/legacy.maxWeeks',
    fallback: 9,
    min: 1,
  }),
}
