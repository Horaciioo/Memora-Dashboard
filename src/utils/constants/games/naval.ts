import type { NavalQualityName } from '@/utils/constants/games/play'

/**
 * Ways to play a naval battle
 * @type {Record<string, string>}
 */

export const NavalModes = {
  Duel: 'duel',
  Bracket: 'bracket',
  Melee: 'melee',
} as const

/**
 * Stage of a naval battle
 * @type {Record<string, string>}
 */

export const NavalPhases = {
  Placement: 'PLACEMENT',
  Battle: 'BATTLE',
  Over: 'OVER',
} as const

/**
 * What a shell did
 * @type {Record<string, string>}
 */

export const NavalResults = {
  Miss: 'MISS',
  Hit: 'HIT',
  Sunk: 'SUNK',
  Spotted: 'SPOTTED',
  Clear: 'CLEAR',
} as const

/**
 * Weapons of a naval battle, in catalogue order
 * @type {Record<string, string>}
 */

export const NavalWeapons = {
  Cannon: 'cannon',
  Airstrike: 'airstrike',
  Broadside: 'broadside',
  Flare: 'flare',
  Torpedo: 'torpedo',
  Pair: 'pair',
  Volley: 'volley',
  Grenade: 'grenade',
  Gunship: 'gunship',
} as const

/**
 * Painted actors of a strike
 * @type {Record<string, string>}
 */

export const NavalActors = {
  Muzzle: 'muzzle',
  Shell: 'shell',
  Mortar: 'mortar',
  Plane: 'plane',
  Bomb: 'bomb',
  Gunship: 'gunship',
  Submarine: 'submarine',
  Missile: 'missile',
  Flare: 'flare',
} as const

/**
 * Look of a landing
 * @type {Record<string, string>}
 */

export const NavalImpacts = {
  Blast: 'blast',
  Shockwave: 'shockwave',
  Light: 'light',
} as const

/**
 * Effect tiers of a sea, auto picks one
 * @type {Object}
 */

export const NavalQualities = {
  Auto: 'auto',
  Full: 'full',
  Reduced: 'reduced',
  Minimal: 'minimal',
} as const

export type NavalTierName = Exclude<NavalQualityName, typeof NavalQualities.Auto>

/**
 * Footprint of a weapon on the sea
 * @type {Record<string, string>}
 */

export const NavalShapes = {
  Point: 'point',
  Line: 'line',
  Cross: 'cross',
  Square: 'square',
  Ray: 'ray',
} as const
