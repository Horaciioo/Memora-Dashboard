/**
 * Capitalize first letter
 * @param {string} word - Text
 * @return {string} - Capitalized word
 */

export function capitalizeFirstLetter(word: string): string {
  // Capitalize first letter
  return word.charAt(0).toUpperCase() + word.slice(1)
}

/**
 * Fold accents & case
 * @param {string} text - Raw text
 * @return {string} - Comparable text
 */

export function foldText(text: string): string {
  // Strip diacritics
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\u0153/g, 'oe')
    .replace(/\u00e6/g, 'ae')
}

/**
 * Fill the {slots} of a sentence
 * @param {string} template - Sentence with slots
 * @param {Record<string, string>} values - Slot values
 * @return {string} - Sentence
 */

export function fillTemplate(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match)
}

/**
 * Trimmed text or nothing
 * @param {unknown} value - Raw value
 * @return {string | null} - Text
 */

export const optionalText = (value: unknown): string | null => {
  const text = typeof value === 'string' ? value.trim() : ''

  return text.length > 0 ? text : null
}
