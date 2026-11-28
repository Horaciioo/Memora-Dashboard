/**
 * Entry moved onto the place of another
 * @param {T[]} list - Current order
 * @param {string} from - Moved key
 * @param {string} to - Target key
 * @return {T[]} - New order, same list when nothing moves
 */

export const moveById = <T extends { id: string }>(list: T[], from: string, to: string): T[] => {
  const fromIndex = list.findIndex((entry) => entry.id === from)
  const toIndex = list.findIndex((entry) => entry.id === to)
  if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) return list
  const next = [...list]
  next.splice(toIndex, 0, next.splice(fromIndex, 1)[0]!)

  return next
}
