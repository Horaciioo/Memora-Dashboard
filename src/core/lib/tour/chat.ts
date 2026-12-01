import type { ChatGate, ChatTurn } from '@/declarations/tour/chat'

/**
 * What the member told Memora
 * @typedef {Object} IntakeAnswers
 * @property {string} [birthday] - ISO day
 * @property {boolean} [celebrateBirthday] - Wants it wished
 * @property {string[]} [languages] - Language codes
 * @property {boolean} [colorBlind] - Said colour vision deficiency
 * @property {boolean} [colorFit] - Found colour mode that suits
 * @property {boolean} [instagram] - Gave required network
 * @property {boolean} [detail] - Can say which ones
 * @property {boolean} [examples] - Asked to see examples first
 * @property {boolean} [written] - Wrote it down not keep quiet
 * @property {boolean} [hurdle] - Has something to slow moderation
 */

export interface IntakeAnswers {
  birthday?: string
  celebrateBirthday?: boolean
  languages?: string[]
  colorBlind?: boolean
  colorFit?: boolean
  instagram?: boolean
  hurdle?: boolean
  detail?: boolean
  examples?: boolean
  written?: boolean
}

// What each gate asks of answers
const GATES: Record<ChatGate, (answers: IntakeAnswers) => boolean> = {
  birthday: (answers) => Boolean(answers.birthday),
  colorBlind: (answers) => answers.colorBlind === true,
  notColorBlind: (answers) => answers.colorBlind === false,
  colorFit: (answers) => answers.colorFit === true,
  colorNoFit: (answers) => answers.colorFit === false,
  noInstagram: (answers) => answers.instagram === false,
  hurdle: (answers) => answers.hurdle === true,
  detail: (answers) => answers.detail === true,
  examples: (answers) => answers.examples === true,
  written: (answers) => answers.written === true,
  passed: (answers) =>
    answers.hurdle === false || answers.detail === false || answers.written === false,
}

/**
 * Tell answers let turn play
 * @param {ChatGate | undefined} gate - Answer the turn waits for
 * @param {IntakeAnswers} answers - Answers so far
 * @return {boolean} - Turn open
 */

const isOpen = (gate: ChatGate | undefined, answers: IntakeAnswers): boolean =>
  gate === undefined || GATES[gate](answers)

/**
 * Turn that follows
 * @param {ChatTurn[]} script - Memora's turns
 * @param {number} from - Turn just played
 * @param {IntakeAnswers} answers - Answers so far
 * @return {number | null} - Next turn or null at end
 */

export const nextTurn = (
  script: ChatTurn[],
  from: number,
  answers: IntakeAnswers
): number | null => {
  for (let index = from + 1; index < script.length; index += 1) {
    if (isOpen(script[index]?.requires, answers)) return index
  }

  return null
}

/**
 * How long Memora types a message
 * @param {number} length - Characters
 * @param {Object} pace - Typing settings
 * @param {number} pace.typingMsPerChar - Time per character
 * @param {number} pace.typingMinMs - Shortest
 * @param {number} pace.typingMaxMs - Longest
 * @return {number} - Milliseconds
 */

export const typingDuration = (
  length: number,
  pace: { typingMsPerChar: number; typingMinMs: number; typingMaxMs: number }
): number => Math.min(Math.max(length * pace.typingMsPerChar, pace.typingMinMs), pace.typingMaxMs)
