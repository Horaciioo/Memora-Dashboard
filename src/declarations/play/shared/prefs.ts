/**
 * One display switch of a game
 * @typedef {Object} PlayPrefSpec
 * @property {string} key - Switch key
 * @property {string} label - Name
 * @property {string} hint - What it changes
 * @property {boolean} initial - Value before the player chooses
 */

export interface PlayPrefSpec {
  key: string
  label: string
  hint: string
  initial: boolean
}

// Time bar, shared by the games that draw one in their HUD
export const PLAY_CLOCK_PREF: PlayPrefSpec = {
  key: 'clock',
  label: 'Barre de temps',
  hint: 'La barre qui se vide pendant la manche.',
  initial: true,
}
