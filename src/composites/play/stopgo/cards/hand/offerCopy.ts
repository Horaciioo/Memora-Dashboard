import { fillPlayMessage } from '@/declarations/play/copy'
import { STOPGO_HAND_COPY } from '@/declarations/play/stopgo/copy'

/**
 * Words of the card offer
 * @param {string | null} [targetName] - Mystery target
 * @return {{ lead: string, hint: string, action: string }} - Words
 */

export const offerCopy = (targetName?: string | null) =>
  targetName
    ? {
        lead: STOPGO_HAND_COPY.sealLead,
        hint: fillPlayMessage(STOPGO_HAND_COPY.sealHint, { name: targetName }),
        action: STOPGO_HAND_COPY.seal,
      }
    : {
        lead: STOPGO_HAND_COPY.pickLead,
        hint: STOPGO_HAND_COPY.pickHint,
        action: STOPGO_HAND_COPY.keep,
      }
