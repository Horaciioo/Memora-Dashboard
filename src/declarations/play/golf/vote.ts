import { GolfModes } from '@/utils/constants/games/play'
import type { GolfModeName } from '@/utils/constants/games/play'
import type { IconName } from '@/declarations/ui/glyphs/icons'

/**
 * Steps of the vote after the rules
 * @type {Record<string, string>}
 */

export const GolfVoteSteps = {
  Mode: 'mode',
  Rounds: 'rounds',
  Course: 'course',
} as const

export type GolfVoteStep = (typeof GolfVoteSteps)[keyof typeof GolfVoteSteps]

/**
 * Glyph of each format
 * @type {Record<GolfModeName, IconName>}
 */

export const GOLF_MODE_ICONS: Record<GolfModeName, IconName> = {
  [GolfModes.Casual]: 'golfFlag',
  [GolfModes.Tournament]: 'playTrophy',
  [GolfModes.Chaos]: 'golfTornado',
}

/**
 * Timings of the vote, ms
 * @type {Record<string, number>}
 */

export const GOLF_VOTE_TIMING = {
  // Time to vote on each step
  limit: 15_000,
  // Avatar lands on its card
  land: 520,
  // Tournament draw: grid, pile, corner, deal, fade
  deck: {
    hold: 900,
    stackGap: 140,
    stack: 520,
    move: 650,
    dealGap: 260,
    deal: 560,
    vanish: 420,
    rest: 1400,
    // Imperfect pile, degrees and card widths
    maxTilt: 9,
    maxShift: 0.08,
    // Gap between cards, in card widths
    gap: 0.18,
    // Joined later than this, the draw shows its end
    lateJoin: 600,
  },
} as const

/**
 * Actions of the vote, as the route reads them
 * @type {Record<string, string>}
 */

export const GolfVoteActions = {
  Open: 'open',
  Pick: 'pick',
  Close: 'close',
  Cancel: 'cancel',
} as const

export type GolfVoteAction = (typeof GolfVoteActions)[keyof typeof GolfVoteActions]

/**
 * Words of the vote screens
 * @type {Record<string, string>}
 */

export const GOLF_VOTE_COPY = {
  modeTitle: 'Format',
  modeLead: 'Choisis le type de la partie.',
  roundsTitle: 'Parcours',
  roundsLead: 'Combien de parcours dans le tournoi ?',
  roundsHint: '{count} parcours de six trous, les scores s’additionnent.',
  roundsUnit: 'parcours',
  courseTitle: 'Parcours',
  courseLead: 'Choisis le terrain de jeu.',
  courseLeadTournament: 'Choisis le premier parcours, les autres sont tirés au sort.',
  casualHint: 'Un seul parcours, le moins de coups gagne.',
  tournamentHint: 'Les parcours s’enchaînent et les scores s’additionnent.',
  chaosHint: '{orbs} fois plus d’orbes, {malus} fois plus de malus et {hand} pouvoirs en main.',
  confirm: 'Valider',
  back: 'Retour',
  you: 'Toi',
  timer: 'Temps restant',
  progress: 'Étape {n} sur {total}',
  deckTitle: 'Tirage du tournoi',
  deckLead: 'Les parcours du tournoi, dans l’ordre de jeu.',
  deckSlot: 'Parcours {n}',
} as const
