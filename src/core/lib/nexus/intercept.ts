/**
 * Text meant for the console
 * @param {string} text - Typed text
 * @return {boolean} - First visible character is dollar
 */

export const isNexusInput = (text: string): boolean => text.trimStart().startsWith('$')
