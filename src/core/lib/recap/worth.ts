import type { Recap } from '@/types/organisation/recap'

/**
 * Whether Memora has something to say
 * @param {Recap | null} recap - Recap on the sheet
 * @return {boolean} - Fresh movement present
 */

export const hasNews = (recap: Recap | null): boolean =>
  Boolean(
    recap?.threads.some(
      (thread) =>
        thread.tier === 'act' &&
        // Standing queue is never news
        thread.beats.some((beat) => beat.beat !== 'absencesWaiting')
    )
  )
