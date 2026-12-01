import { varied } from '@/core/lib/assistant/language/variants'
import { RECAP_GREETINGS } from '@/declarations/assistant/variants/recap'

/**
 * Memora's hello before the recap, fitted to the hour and never twice the same in a row
 * @param {string} name - First name of the member
 * @param {number} [hour] - Hour of the day
 * @return {string} - Greeting
 */

export const greetingFor = (name: string, hour = new Date().getHours()): string => {
  const { eveningFrom, morningFrom, day, evening } = RECAP_GREETINGS
  const isEvening = hour >= eveningFrom || hour < morningFrom

  return varied('recap.hello', isEvening ? evening : day, { name })
}
