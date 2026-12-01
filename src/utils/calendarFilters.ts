/**
 * Off list once one choice remains
 * @param {T[]} all - Every choice of the group
 * @param {T[]} hidden - Choices switched off
 * @param {T} item - Choice isolated
 * @return {T[]} - Every other one
 */

export const isolateChoice = <T extends string>(all: T[], hidden: T[], item: T): T[] => {
  const others = all.filter((choice) => choice !== item)
  const isAlone = !hidden.includes(item) && others.every((choice) => hidden.includes(choice))

  return isAlone ? [] : others
}
