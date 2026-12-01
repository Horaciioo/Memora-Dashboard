/**
 * Golf powers
 * @type {Record<string, string>}
 */

export const GolfPowers = {
  Tornado: 'tornado',
  Sticky: 'sticky',
  Ice: 'ice',
  Giant: 'giant',
  Mini: 'mini',
  AntiCollision: 'antiCollision',
  Bumper: 'bumper',
  Ghost: 'ghost',
  Gust: 'gust',
  Fart: 'fart',
  Flash: 'flash',
  Steady: 'steady',
  Twist: 'twist',
  Mirror: 'mirror',
  Blind: 'blind',
  Lob: 'lob',
  BumperMan: 'bumperMan',
  BoingBoing: 'boingBoing',
  Teleport: 'teleport',
} as const

/**
 * Golf formats: one map, a run of maps, or a wild map
 * @type {Record<string, string>}
 */

export const GolfModes = {
  Casual: 'casual',
  Tournament: 'tournament',
  Chaos: 'chaos',
} as const

/**
 * Stage of a golf hole
 * @type {Record<string, string>}
 */

export const GolfPhases = {
  Countdown: 'countdown',
  Playing: 'playing',
  Closed: 'closed',
  Over: 'over',
} as const

/**
 * Ground under a golf ball
 * @type {Record<string, string>}
 */

export const GolfSurfaces = {
  Grass: 'grass',
  Sand: 'sand',
  Ice: 'ice',
  Boost: 'boost',
  Water: 'water',
} as const
