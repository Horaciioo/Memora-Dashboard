import 'server-only'

import { redact, spokenLines } from '@/core/lib/assistant/mistral'
import { consume } from '@/core/lib/http/rateLimit'
import { MISTRAL_PROMPT, MISTRAL_SETTINGS, readMistralKey } from '@/declarations/assistant/mistral'
import { logger } from '@/core/lib/logger'
import { MINUTE_MS } from '@/utils/constants/time'

// Counter shared by every member
const TEAM_IDENTITY = 'team'

// Refusals that retrying cannot fix
const BLOCKING = [401, 402, 403, 429]

// Calls stay off until then, epoch ms
let pausedUntil = 0

// Member budget first, so one member never drains the team
const hasBudget = async (accountId: string): Promise<boolean> =>
  (await consume('mistralMember', accountId)).allowed &&
  (await consume('mistralTeam', TEAM_IDENTITY)).allowed

/**
 * Ask Mistral for a free answer
 * @param {string} text - Typed sentence
 * @param {string} accountId - Asking member
 * @return {Promise<string[] | null>} - Lines, nothing keeps the local reply
 */

export const askMistral = async (text: string, accountId: string): Promise<string[] | null> => {
  const key = readMistralKey()
  if (!key || Date.now() < pausedUntil || !(await hasBudget(accountId))) return null

  try {
    const response = await fetch(MISTRAL_SETTINGS.endpoint, {
      method: 'POST',
      signal: AbortSignal.timeout(MISTRAL_SETTINGS.timeoutMs),
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        model: MISTRAL_SETTINGS.model,
        max_tokens: MISTRAL_SETTINGS.maxTokens,
        temperature: MISTRAL_SETTINGS.temperature,
        messages: [
          { role: 'system', content: MISTRAL_PROMPT },
          { role: 'user', content: redact(text) },
        ],
      }),
    })

    if (!response.ok) {
      if (BLOCKING.includes(response.status)) {
        pausedUntil = Date.now() + MISTRAL_SETTINGS.pauseMinutes * MINUTE_MS
      }
      // The status only, never the sentence
      logger.warn(`[mistral] refused with ${response.status}`)
      return null
    }

    const payload = (await response.json()) as {
      choices?: { message?: { content?: unknown } }[]
    }
    const content = payload.choices?.[0]?.message?.content
    const lines = typeof content === 'string' ? spokenLines(content) : []

    return lines.length > 0 ? lines : null
  } catch (error) {
    logger.warn('[mistral] unreachable', error)
    return null
  }
}

/**
 * Lift the pause
 * @return {void}
 */

export const resumeMistral = (): void => {
  pausedUntil = 0
}
