import { REPLY_TONES } from '@/declarations/assistant/replyTones'
import type { ReplyTone } from '@/types/organisation/replyTone'
import type { ScenarioChoice } from '@/types/organisation/scenario'

/**
 * Nature of a choice button
 * @param {ScenarioChoice} choice - Offered answer
 * @return {ReplyTone} - Said or read from value
 */

export const replyTone = ({ value, tone }: ScenarioChoice): ReplyTone =>
  tone ?? (Object.hasOwn(REPLY_TONES, value) ? REPLY_TONES[value] : 'main')
