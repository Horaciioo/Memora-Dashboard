import { QUIET_PUSH_AGENTS } from '@/declarations/pwa/worker'

/**
 * Push may skip its system notice
 * @param {boolean} isFocused - A Memora window has the focus
 * @param {string} userAgent - Worker user agent
 * @return {boolean} - Notice can stay hidden
 */

export const staysQuiet = (isFocused: boolean, userAgent: string): boolean =>
  // Safari & Firefox revoke silent pushes
  isFocused && QUIET_PUSH_AGENTS.test(userAgent)
