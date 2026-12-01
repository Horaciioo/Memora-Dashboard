import { GolfPowers, GolfModes, GolfPhases, GolfSurfaces } from '@/utils/constants/games/golf'
import {
  NavalModes,
  NavalPhases,
  NavalResults,
  NavalWeapons,
  NavalActors,
  NavalImpacts,
  NavalQualities,
  NavalShapes,
} from '@/utils/constants/games/naval'
import { SuspensPhases } from '@/utils/constants/games/suspens'
import { StopGoPhases, StopGoMoveKinds } from '@/utils/constants/games/stopgo'

/**
 * Games of Memora Play
 * @type {Record<string, string>}
 */

export const PlayGames = {
  Baccalaureat: 'BACCALAUREAT',
  Golf: 'GOLF',
  Bomb: 'BOMB',
  Ludo: 'LUDO',
  Naval: 'NAVAL',
  Jumble: 'JUMBLE',
  Echo: 'ECHO',
  Glitch: 'GLITCH',
  Croquis: 'CROQUIS',
  Suspens: 'SUSPENS',
  StopGo: 'STOP_GO',
  Concordat: 'CONCORDAT',
} as const

export type PlayGameName = (typeof PlayGames)[keyof typeof PlayGames]

// Play bot levels
export const PlayBotKinds = {
  Easy: 'EASY',
  Medium: 'MEDIUM',
  Hard: 'HARD',
} as const

export type PlayBotKindName = (typeof PlayBotKinds)[keyof typeof PlayBotKinds]

/**
 * Life of a game
 * @type {Record<string, string>}
 */

export const PlayStatuses = {
  Lobby: 'LOBBY',
  Running: 'RUNNING',
  Paused: 'PAUSED',
  Finished: 'FINISHED',
  Abandoned: 'ABANDONED',
} as const

export type PlayStatusName = (typeof PlayStatuses)[keyof typeof PlayStatuses]

/**
 * Statuses still holding their players
 * @type {readonly PlayStatusName[]}
 */

export const PLAY_OPEN_STATUSES: readonly PlayStatusName[] = [
  PlayStatuses.Lobby,
  PlayStatuses.Running,
  PlayStatuses.Paused,
]

/**
 * How a player ended a game
 * @type {Record<string, string>}
 */

export const PlayOutcomes = {
  Win: 'WIN',
  Draw: 'DRAW',
  Loss: 'LOSS',
} as const

export type PlayOutcomeName = (typeof PlayOutcomes)[keyof typeof PlayOutcomes]

/**
 * Seats an invitation offers
 * @type {Record<string, string>}
 */

export const PlayInviteRoles = {
  Player: 'PLAYER',
  Spectator: 'SPECTATOR',
} as const

export type PlayInviteRoleName = (typeof PlayInviteRoles)[keyof typeof PlayInviteRoles]

// Faces shown per picker section, search reaches the rest
export const PLAY_INVITE_SHOWN = 5

/**
 * Kinds of Play notice
 * @type {Record<string, string>}
 */

export const PlayNoticeKinds = {
  Invite: 'invite',
  Spectate: 'spectate',
  Rematch: 'rematch',
  Started: 'started',
  Finished: 'finished',
} as const

export type PlayNoticeKindName = (typeof PlayNoticeKinds)[keyof typeof PlayNoticeKinds]

/**
 * Who finds a game in the lists
 * @type {Record<string, string>}
 */

export const PlayVisibilities = {
  Public: 'PUBLIC',
  Private: 'PRIVATE',
} as const

export type PlayVisibilityName = (typeof PlayVisibilities)[keyof typeof PlayVisibilities]

/**
 * What a chat line is
 * @type {Record<string, string>}
 */

export const PlayMessageKinds = {
  Text: 'TEXT',
  Joined: 'JOINED',
  Left: 'LEFT',
  Kicked: 'KICKED',
  Requested: 'REQUESTED',
} as const

export type PlayMessageKindName = (typeof PlayMessageKinds)[keyof typeof PlayMessageKinds]

export type GolfPowerName = (typeof GolfPowers)[keyof typeof GolfPowers]

export type GolfModeName = (typeof GolfModes)[keyof typeof GolfModes]

export type GolfPhaseName = (typeof GolfPhases)[keyof typeof GolfPhases]

export type GolfSurfaceName = (typeof GolfSurfaces)[keyof typeof GolfSurfaces]

export type NavalModeName = (typeof NavalModes)[keyof typeof NavalModes]

export type NavalPhaseName = (typeof NavalPhases)[keyof typeof NavalPhases]

export type NavalResultName = (typeof NavalResults)[keyof typeof NavalResults]

export type NavalWeaponName = (typeof NavalWeapons)[keyof typeof NavalWeapons]

export type NavalActorName = (typeof NavalActors)[keyof typeof NavalActors]

export type NavalImpactName = (typeof NavalImpacts)[keyof typeof NavalImpacts]

export type NavalQualityName = (typeof NavalQualities)[keyof typeof NavalQualities]

export type NavalShapeName = (typeof NavalShapes)[keyof typeof NavalShapes]

export type SuspensPhaseName = (typeof SuspensPhases)[keyof typeof SuspensPhases]

export type StopGoPhaseName = (typeof StopGoPhases)[keyof typeof StopGoPhases]

export type StopGoMoveKindName = (typeof StopGoMoveKinds)[keyof typeof StopGoMoveKinds]
