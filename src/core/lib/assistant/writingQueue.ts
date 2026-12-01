import { ASSISTANT_SETTINGS } from '@/declarations/assistant/settings'

/**
 * Wait of each line said together
 * @param {readonly string[]} lines - Lines mounted at once
 * @return {number[]} - Milliseconds before each starts
 */

export const queueDelays = (lines: readonly string[]): number[] => {
  const { typingMsPerChar: step, typingLeadMs: lead } = ASSISTANT_SETTINGS
  let wait = 0

  return lines.map((line) => {
    const mine = wait
    wait += line.length * step + lead

    return mine
  })
}
