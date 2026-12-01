import twoFactor from '@/configurations/system/two-factor.json'
import { readInteger } from '@/declarations/configurations/readers'

/**
 * Second factor bounds
 * @type {{ digits: number, periodSeconds: number, driftSteps: number, secretBytes: number, recoveryCodeCount: number, recoveryCodeBytes: number, unlockMinutes: number, enrolmentMinutes: number }}
 */

export const TWO_FACTOR_SETTINGS = {
  digits: readInteger(twoFactor.digits, {
    path: 'system/two-factor.digits',
    fallback: 6,
    min: 6,
    max: 8,
  }),
  periodSeconds: readInteger(twoFactor.periodSeconds, {
    path: 'system/two-factor.periodSeconds',
    fallback: 30,
    min: 15,
    max: 120,
  }),
  driftSteps: readInteger(twoFactor.driftSteps, {
    path: 'system/two-factor.driftSteps',
    fallback: 1,
    min: 0,
    max: 5,
  }),
  secretBytes: readInteger(twoFactor.secretBytes, {
    path: 'system/two-factor.secretBytes',
    fallback: 20,
    min: 16,
    max: 64,
  }),
  recoveryCodeCount: readInteger(twoFactor.recoveryCodeCount, {
    path: 'system/two-factor.recoveryCodeCount',
    fallback: 10,
    min: 1,
    max: 32,
  }),
  recoveryCodeBytes: readInteger(twoFactor.recoveryCodeBytes, {
    path: 'system/two-factor.recoveryCodeBytes',
    fallback: 5,
    min: 4,
    max: 16,
  }),
  unlockMinutes: readInteger(twoFactor.unlockMinutes, {
    path: 'system/two-factor.unlockMinutes',
    fallback: 15,
    min: 1,
    max: 720,
  }),
  enrolmentMinutes: readInteger(twoFactor.enrolmentMinutes, {
    path: 'system/two-factor.enrolmentMinutes',
    fallback: 10,
    min: 1,
    max: 60,
  }),
}
