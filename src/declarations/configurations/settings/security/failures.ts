import failures from '@/configurations/system/failures.json'
import { readInteger } from '@/declarations/configurations/readers'

/**
 * Failures kept in the journal
 * @type {{ traceMaxLength: number, messageMaxLength: number, repeatWindowSeconds: number, repeatKeysMax: number }}
 */

export const FAILURE_SETTINGS = {
  traceMaxLength: readInteger(failures.traceMaxLength, {
    path: 'system/failures.traceMaxLength',
    fallback: 2000,
    min: 200,
  }),
  messageMaxLength: readInteger(failures.messageMaxLength, {
    path: 'system/failures.messageMaxLength',
    fallback: 300,
    min: 50,
  }),
  repeatWindowSeconds: readInteger(failures.repeatWindowSeconds, {
    path: 'system/failures.repeatWindowSeconds',
    fallback: 300,
    min: 10,
  }),
  repeatKeysMax: readInteger(failures.repeatKeysMax, {
    path: 'system/failures.repeatKeysMax',
    fallback: 200,
    min: 10,
  }),
}
