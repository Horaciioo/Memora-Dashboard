// Read once
const subscribeNever = (): (() => void) => () => undefined

/**
 * useSyncExternalStore args for browser value
 * @param {() => T} read - Browser read
 * @return {[() => () => void, () => T, () => null]} - Subscribe client & server snapshots
 */

export const browserSnapshot = <T>(read: () => T): [() => () => void, () => T, () => null] => [
  subscribeNever,
  read,
  () => null,
]
