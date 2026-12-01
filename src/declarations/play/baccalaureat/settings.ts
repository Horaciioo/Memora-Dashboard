import baccalaureat from '@/configurations/play/baccalaureat.json'
import {
  readBoolean,
  readChoice,
  readInteger,
  readNode,
  readString,
  readStringList,
} from '@/declarations/configurations/readers'
import { BACCALAUREAT_CATEGORIES } from '@/declarations/play/baccalaureat/categories'
import { BACCALAUREAT_PACKS } from '@/declarations/play/baccalaureat/packs'
import { BACCALAUREAT_SHARING } from '@/declarations/play/baccalaureat/sharing'
import { readRange } from '@/declarations/play/shared/range'
import { minGames } from '@/declarations/play/shared/tournament'
import { PLAY_SETTINGS } from '@/declarations/play/settings'

export const stop = readNode(baccalaureat.stop, 'play/baccalaureat.stop')

export const points = readNode(baccalaureat.points, 'play/baccalaureat.points')

export const flash = readNode(baccalaureat.flash, 'play/baccalaureat.flash')

export const bacTournament = readNode(baccalaureat.tournament, 'play/baccalaureat.tournament')

// Seat bounds
export const minPlayers = readInteger(baccalaureat.minPlayers, {
  path: 'play/baccalaureat.minPlayers',
  fallback: 2,
  min: 1,
})

// Letter sets
export const alphabet = readString(baccalaureat.alphabet, {
  path: 'play/baccalaureat.alphabet',
  fallback: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
})

/**
 * Baccalaureat settings
 * @type {Object}
 */

export const BACCALAUREAT_SETTINGS = {
  minPlayers,
  maxPlayers: readInteger(baccalaureat.maxPlayers, {
    path: 'play/baccalaureat.maxPlayers',
    fallback: 6,
    min: minPlayers,
  }),
  countdownSeconds: readInteger(baccalaureat.countdownSeconds, {
    path: 'play/baccalaureat.countdownSeconds',
    fallback: 5,
    min: 0,
  }),
  roundSeconds: readRange(baccalaureat.roundSeconds, 'play/baccalaureat.roundSeconds', {
    initial: 120,
    min: 30,
    max: 600,
  }),
  rounds: readRange(baccalaureat.rounds, 'play/baccalaureat.rounds', {
    initial: 5,
    min: 1,
    max: 26,
  }),
  categories: readRange(baccalaureat.categories, 'play/baccalaureat.categories', {
    initial: 6,
    min: 3,
    max: 10,
  }),
  customCategories: readInteger(baccalaureat.customCategories, {
    path: 'play/baccalaureat.customCategories',
    fallback: 4,
    min: 0,
  }),
  categoryLength: readInteger(baccalaureat.categoryLength, {
    path: 'play/baccalaureat.categoryLength',
    fallback: 32,
    min: 1,
  }),
  minWordLength: readInteger(baccalaureat.minWordLength, {
    path: 'play/baccalaureat.minWordLength',
    fallback: 3,
    min: 1,
  }),
  wordLength: readInteger(baccalaureat.wordLength, {
    path: 'play/baccalaureat.wordLength',
    fallback: 40,
    min: 1,
  }),
  stop: {
    enabled: readBoolean(stop.enabled, { path: 'play/baccalaureat.stop.enabled', fallback: true }),
  },
  submitGraceSeconds: readInteger(baccalaureat.submitGraceSeconds, {
    path: 'play/baccalaureat.submitGraceSeconds',
    fallback: 2,
    min: 0,
  }),
  reviewSeconds: readInteger(baccalaureat.reviewSeconds, {
    path: 'play/baccalaureat.reviewSeconds',
    fallback: 60,
    min: 5,
  }),
  nextSeconds: readInteger(baccalaureat.nextSeconds, {
    path: 'play/baccalaureat.nextSeconds',
    fallback: 15,
    min: 3,
  }),
  points: {
    unique: readInteger(points.unique, {
      path: 'play/baccalaureat.points.unique',
      fallback: 10,
      min: 0,
    }),
    sharedRule: readChoice(points.sharedRule, {
      path: 'play/baccalaureat.points.sharedRule',
      fallback: 'half',
      allowed: Object.keys(BACCALAUREAT_SHARING) as (keyof typeof BACCALAUREAT_SHARING)[],
    }),
    stopBonus: readInteger(points.stopBonus, {
      path: 'play/baccalaureat.points.stopBonus',
      fallback: 5,
      min: 0,
    }),
  },
  flash: {
    roundSeconds: readInteger(flash.roundSeconds, {
      path: 'play/baccalaureat.flash.roundSeconds',
      fallback: 30,
      min: 1,
    }),
    pack: readChoice(flash.pack, {
      path: 'play/baccalaureat.flash.pack',
      fallback: 'flash',
      allowed: Object.keys(BACCALAUREAT_PACKS) as (keyof typeof BACCALAUREAT_PACKS)[],
    }),
  },
  // Round clocks offered at setup
  roundPresets: (Array.isArray(baccalaureat.roundSeconds.presets)
    ? baccalaureat.roundSeconds.presets
    : [60, 120, 180]
  ).map((seconds, index) =>
    readInteger(seconds, {
      path: `play/baccalaureat.roundSeconds.presets.${index}`,
      fallback: 120,
      min: 1,
    })
  ),
  // Tournament lengths offered, rounds per game
  tournament: {
    games: (Array.isArray(bacTournament.games) ? bacTournament.games : [3, 6, 9]).map(
      (games, index) =>
        readInteger(games, {
          path: `play/baccalaureat.tournament.games.${index}`,
          fallback: 3,
          min: minGames,
          max: PLAY_SETTINGS.tournament.maxGames,
        })
    ),
    rounds: readInteger(bacTournament.rounds, {
      path: 'play/baccalaureat.tournament.rounds',
      fallback: 3,
      min: 1,
    }),
  },
  alphabet: [...alphabet.toUpperCase()],
  letters: [
    ...readString(baccalaureat.letters, {
      path: 'play/baccalaureat.letters',
      fallback: alphabet,
    }).toUpperCase(),
  ].filter((letter) => alphabet.includes(letter)),
  defaultCategories: readStringList(baccalaureat.defaultCategories, {
    path: 'play/baccalaureat.defaultCategories',
    fallback: ['firstName', 'country', 'city', 'animal', 'job', 'fruitVegetable'],
    allowed: Object.keys(BACCALAUREAT_CATEGORIES),
  }),
}
