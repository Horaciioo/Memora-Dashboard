/**
 * Add a command
 * @param {string[]} entries - History
 * @param {string} entry - Typed command
 * @param {number} limit - Most entries kept
 * @return {string[]} - New history
 */

export const pushHistory = (entries: string[], entry: string, limit: number): string[] => {
  const text = entry.trim()
  if (!text || entries.at(-1) === text) return entries

  return [...entries, text].slice(-limit)
}

/**
 * Move through the history
 * @param {string[]} entries - History
 * @param {number} cursor - Position
 * @param {1 | -1} direction - Down is 1
 * @return {number} - New position
 */

export const stepHistory = (entries: string[], cursor: number, direction: 1 | -1): number =>
  Math.min(entries.length, Math.max(0, cursor + direction))

/**
 * Find older command with text
 * @param {string[]} entries - History
 * @param {string} query - Searched text
 * @param {number} before - Search entries under this position
 * @return {number} - Position or -1
 */

export const searchHistory = (entries: string[], query: string, before: number): number => {
  if (!query) return -1
  const needle = query.toLowerCase()

  for (let index = Math.min(before, entries.length) - 1; index >= 0; index -= 1) {
    if (entries[index].toLowerCase().includes(needle)) return index
  }

  return -1
}
