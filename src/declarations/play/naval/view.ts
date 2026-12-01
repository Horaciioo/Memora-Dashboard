import naval from '@/configurations/play/naval.json'
import { readInteger, readNode, readNumber } from '@/declarations/configurations/readers'
import { NavalWeapons } from '@/utils/constants/games/naval'
import type { NavalWeaponName } from '@/utils/constants/games/play'

// Raw nodes
const view = readNode(naval.view, 'play/naval.view')
const shake = readNode(naval.shake, 'play/naval.shake')

/**
 * Look & gestures of a sea
 * @type {Object}
 */

export const NAVAL_VIEW = {
  // Board tilt in degrees
  tilt: readNumber(view.tilt, { path: 'play/naval.view.tilt', fallback: 14, min: 0, max: 40 }),
  perspective: readInteger(view.perspective, {
    path: 'play/naval.view.perspective',
    fallback: 1600,
    min: 400,
  }),
  // Finger travel counted as tap
  tapSlopPx: readInteger(view.tapSlopPx, {
    path: 'play/naval.view.tapSlopPx',
    fallback: 10,
    min: 1,
  }),
  swipePx: readInteger(view.swipePx, { path: 'play/naval.view.swipePx', fallback: 24, min: 4 }),
  // Paint rate of a calm sea
  idleFps: readInteger(view.idleFps, {
    path: 'play/naval.view.idleFps',
    fallback: 30,
    min: 1,
    max: 120,
  }),
}

/**
 * Screen shake of each weapon
 * @type {Record<NavalWeaponName, number>}
 */

export const NAVAL_SHAKE = Object.fromEntries(
  Object.values(NavalWeapons).map((name) => [
    name,
    readNumber(shake[name], { path: `play/naval.shake.${name}`, fallback: 0, min: 0, max: 30 }),
  ])
) as Record<NavalWeaponName, number>
