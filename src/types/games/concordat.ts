import type {
  ConcordatAirKind,
  ConcordatScarKind,
  ConcordatBotLevelName,
  ConcordatPowerName,
  ConcordatBotPersonalityName,
  ConcordatBuildingKind,
  ConcordatChokeKind,
  ConcordatEventKind,
  ConcordatDifficultyName,
  ConcordatModeName,
  ConcordatLaunchWeapon,
  ConcordatStrikeKind,
  ConcordatTechPath,
  ConcordatWorldKind,
  ConcordatZoneKind,
  ConcordatOfferKind,
  ConcordatRouteKind,
  ConcordatShipKind,
  ConcordatTieKind,
  ConcordatPhaseName,
  ConcordatResourceName,
  ConcordatStyleName,
  ConcordatWeaponName,
} from '@/utils/constants/games/concordat'

/**
 * Named group of tiles
 * @typedef {Object} ConcordatProvince
 */

export interface ConcordatProvince {
  // From one
  id: number
  name: string
  resource: ConcordatResourceName
  tiles: number
  // Centre tile
  x: number
  y: number
}

/**
 * Generated map
 * @typedef {Object} ConcordatMap
 */

export interface ConcordatMap {
  width: number
  height: number
  seed: number
  style: ConcordatStyleName
  terrain: Uint8Array
  province: Uint16Array
  // Index is province id minus one
  provinces: ConcordatProvince[]
  // Fair start tiles
  starts: number[]
}

/**
 * Strategic spots of a map
 * @typedef {Record<ConcordatChokeKind, number[]>} ConcordatChokepoints
 */

export type ConcordatChokepoints = Record<ConcordatChokeKind, number[]>

/**
 * Nation in play
 * @typedef {Object} ConcordatPlayerState
 */

export interface ConcordatPlayerState {
  // From one
  id: number
  // Null for a bot
  accountId: string | null
  alive: boolean
  troops: number
  gold: number
  tiles: number
  // Gold per second of held terrain
  income: number
  provincesHeld: number
  // 0 to 100
  stability: number
  // Tile
  capital: number
  start: number
  protectedUntil: number
  eliminatedAt: number
  // Border tiles
  front: Set<number>
  // Human seat
  kind: ConcordatPowerName
  // Country or tribe name
  name: string
  // Packed RGB
  color: number
  // Shares of the troop ceiling
  capShare: number
  growthShare: number
  goldShare: number
  // Bot level of a country
  level?: ConcordatBotLevelName
  // Tribe forming first land
  spawnAt?: number
}

/**
 * Troops pushing into a target
 * @typedef {Object} ConcordatCorps
 */

export interface ConcordatCorps {
  id: number
  owner: number
  // Player id
  target: number
  troops: number
  // Fraction of the next tile
  progress: number
  // Share of the reserve sent
  drive?: number
  // End tick of a feint
  feint?: number
  // Tile the push heads for
  aim?: number
  // Province the push works on
  zone?: number
  // Target troops against push
  guard?: number
}

/**
 * Something worth a journal line
 * @typedef {Object} ConcordatEvent
 */

export interface ConcordatEvent {
  tick: number
  kind: ConcordatEventKind
  actor: number
  victim: number
  // Tile
  tile: number
}

/**
 * Building on a tile
 * @typedef {Object} ConcordatBuilding
 */

export interface ConcordatBuilding {
  id: number
  owner: number
  kind: ConcordatBuildingKind
  level: number
  tile: number
  // Tick when it works
  readyAt: number
  // Battery ready to fire again
  coolAt?: number
}

/**
 * Ship at sea
 * @typedef {Object} ConcordatShip
 */

export interface ConcordatShip {
  id: number
  owner: number
  kind: ConcordatShipKind
  // Sea tile now
  tile: number
  // Sea tiles still to cross
  path: number[]
  // Troops aboard
  troops: number
  // Land tile to land on
  landing: number
  // Warship may stay without a port
  ttl: number
  // Building id of the home port
  port: number
  // Fraction of the next tile crossed
  progress: number
  // Port a cargo ship sails to
  dest?: number
  // Warship health
  hp?: number
  kills?: number
  vet?: number
  coolAt?: number
  isRetreating?: boolean
}

/**
 * Nation marked as the target
 * @typedef {Object} ConcordatTargetMark
 */

export interface ConcordatTargetMark {
  by: number
  target: number
  until: number
  // Tick the marker may mark again
  readyAt: number
}

/**
 * Emoji thrown at a nation
 * @typedef {Object} ConcordatEmoji
 */

export interface ConcordatEmoji {
  from: number
  // Zero for everyone
  to: number
  emoji: number
  until: number
}

/**
 * Trade ban between two nations
 * @typedef {Object} ConcordatEmbargo
 */

export interface ConcordatEmbargo {
  from: number
  to: number
  // End tick
  until: number
}

/**
 * Tie between two nations
 * @typedef {Object} ConcordatRelation
 */

export interface ConcordatRelation {
  a: number
  b: number
  kind: ConcordatTieKind
  since: number
  // End tick
  until: number
  // Tick a announced break takes effect
  breakAt: number
  // Last reinforcements sent by both nations
  aidA?: number
  aidB?: number
}

/**
 * Proposal waiting for an answer
 * @typedef {Object} ConcordatOffer
 */

export interface ConcordatOffer {
  id: number
  from: number
  to: number
  kind: ConcordatOfferKind
  // Request wording
  ask: number
  // Third nation of a request
  about: number
  expiresAt: number
}

/**
 * Trade route between two buildings
 * @typedef {Object} ConcordatRoute
 */

export interface ConcordatRoute {
  id: number
  a: number
  b: number
  buildingA: number
  buildingB: number
  kind: ConcordatRouteKind
  since: number
  // Sea tiles crossed
  path: number[]
  // Straight length in tiles
  length: number
  // War or blockade stops the income
  isCut: boolean
  // Born of an alliance
  isAlliance?: boolean
}

/**
 * Effects of a nation buildings
 * @typedef {Object} ConcordatEffects
 */

export interface ConcordatEffects {
  gold: number
  cap: number
  growth: number
  calm: number
  upkeep: number
  // Ships a nation may hold
  ships: number
  // Fortresses at work
  fortresses: { tile: number; radius: number; defense: number }[]
  // Trade income of this tick
  trade: number
  // Factor on the earnings
  income: number
  // Defense factor per tile
  defense: number
  // Missiles stopped near a nation
  intercept: number
  shipSpeed: number
  trustGain: number
  // Added to blockade reach of warships
  blockade: number
  // Share of the land upkeep spared
  upkeepCut: number
  canFeint: boolean
  // Gold per second lost
  malus: number
}

/**
 * Research state of a nation
 * @typedef {Object} ConcordatTech
 */

export interface ConcordatTech {
  // Tiers reached
  levels: number[]
  // Path being researched
  path: number
  // Tick the research ends
  readyAt: number
}

/**
 * Missile in flight
 * @typedef {Object} ConcordatStrike
 */

export interface ConcordatStrike {
  id: number
  owner: number
  kind: ConcordatStrikeKind
  tile: number
  // Silo tile
  from?: number
  launchedAt: number
  impactAt: number
  // Battery of the last interceptor fired
  by?: number
  // Tick the last interceptor left
  shotAt?: number
  // Tick the strike is shot down
  killAt?: number
}

/**
 * Helicopter guard or fighter
 * @typedef {Object} ConcordatAircraft
 */

export interface ConcordatAircraft {
  id: number
  owner: number
  kind: ConcordatAirKind
  // Airbase tile
  base: number
  // Guard tile or target tile
  tile: number
  launchedAt: number
  // Tick back on ground
  until: number
  hp: number
  // Last shot & its tile
  shotAt: number
  shotFrom: number
  // Fighter strafed already
  isDone?: boolean
}

/**
 * Scar left by a fight
 * @typedef {Object} ConcordatScar
 */

export interface ConcordatScar {
  tile: number
  radius: number
  at: number
  kind: ConcordatScarKind
}

/**
 * Marked ground
 * @typedef {Object} ConcordatZone
 */

export interface ConcordatZone {
  id: number
  kind: ConcordatZoneKind
  tile: number
  radius: number
  until: number
}

/**
 * Missiles of a nation
 * @typedef {Object} ConcordatArms
 */

export interface ConcordatArms {
  missiles: number
  // Heavy weapons already fired
  heavy: number
  // Tick the next missile is ready
  nextAt: number
}

/**
 * World shock announced
 * @typedef {Object} ConcordatShock
 */

export interface ConcordatShock {
  kind: ConcordatWorldKind
  // Nations touched
  targets: number[]
  // Province for a revolt
  province: number
  // Centre of a disaster zone
  tile: number
  zone: ConcordatZoneKind
  startsAt: number
  endsAt: number
  isApplied: boolean
}

/**
 * Pacing of world shocks
 * @typedef {Object} ConcordatWorld
 */

export interface ConcordatWorld {
  // Tick of the next draw
  nextAt: number
  active: ConcordatShock | null
  // Nations warned of a collapse
  warned: number[]
}

/**
 * Nation
 * @typedef {Object} ConcordatDomination
 */

export interface ConcordatDomination {
  // Side key
  side: number
  since: number
}

/**
 * Population sample of the whole game
 * @typedef {Object} ConcordatSample
 */

export interface ConcordatSample {
  tick: number
  tiles: number[]
}

/**
 * Live game
 * @typedef {Object} ConcordatState
 */

export interface ConcordatState {
  map: ConcordatMap
  phase: ConcordatPhaseName
  tick: number
  // Rates factor
  speed: number
  pickEnd: number
  endTick: number
  protectionTicks: number
  // Seat troops at game open
  startTroops: number
  rng: number
  owner: Uint8Array
  players: ConcordatPlayerState[]
  corps: ConcordatCorps[]
  // Tiles held per player & province
  provinceCounts: Uint16Array
  nextCorpsId: number
  events: ConcordatEvent[]
  // Tiles changed since the last drain
  changed: number[]
  // Ids of buildings
  nextId: number
  buildings: ConcordatBuilding[]
  ships: ConcordatShip[]
  relations: ConcordatRelation[]
  offers: ConcordatOffer[]
  routes: ConcordatRoute[]
  // Public credit per player
  trust: number[]
  // Trade bans
  embargoes: ConcordatEmbargo[]
  traitors: number[]
  // Multi-warhead missiles launched so far
  mirvs: number
  targets: ConcordatTargetMark[]
  emojis: ConcordatEmoji[]
  // Rebuilt every tick from the buildings
  effects: ConcordatEffects[]
  // Territory over time & every journal line
  history: ConcordatSample[]
  log: ConcordatEvent[]
  mode: ConcordatModeName
  // Weapons allowed in this game
  weapons: ConcordatWeaponName[]
  // Temper of the AI powers
  temper?: ConcordatDifficultyName
  // Teams drawn at the start
  teamCount: number
  // Team of each nation
  teams: number[]
  // Tick of the next team draw
  nextDrawAt: number
  techs: ConcordatTech[]
  strikes: ConcordatStrike[]
  aircraft: ConcordatAircraft[]
  scars: ConcordatScar[]
  zones: ConcordatZone[]
  arms: ConcordatArms[]
  world: ConcordatWorld
  domination: ConcordatDomination
  // Slow parts changed since last diff
  isSystemsDirty: boolean
  isOffersDirty: boolean
}

/**
 * Command of a player
 * @typedef {Object} ConcordatIntent
 */

export type ConcordatIntent =
  | { kind: 'engage'; playerId: number; target: number; percent: number; tile?: number }
  | { kind: 'feint'; playerId: number; target: number; percent: number }
  | { kind: 'defend'; playerId: number; target: number; percent: number }
  | { kind: 'research'; playerId: number; path: ConcordatTechPath }
  | {
      kind: 'launch'
      playerId: number
      silo: number
      tile: number
      heavy: boolean
      // Shell or rocket from a battery
      weapon?: ConcordatLaunchWeapon
    }
  | { kind: 'sortie'; playerId: number; base: number; tile: number; air: ConcordatAirKind }
  | { kind: 'retreat'; playerId: number; target: number }
  | { kind: 'placeStart'; playerId: number; tile: number }
  | { kind: 'build'; playerId: number; building: ConcordatBuildingKind; tile: number }
  | { kind: 'upgrade'; playerId: number; id: number }
  | { kind: 'buildShip'; playerId: number; tile: number }
  | { kind: 'moveShip'; playerId: number; ship: number; tile: number }
  | { kind: 'sail'; playerId: number; tile: number; percent: number }
  | {
      kind: 'propose'
      playerId: number
      to: number
      offer: ConcordatOfferKind
      ask: number
      about: number
    }
  | { kind: 'accept'; playerId: number; offer: number }
  | { kind: 'refuse'; playerId: number; offer: number }
  | { kind: 'break'; playerId: number; with: number }
  | { kind: 'aid'; playerId: number; to: number; percent: number }
  | { kind: 'gift'; playerId: number; to: number; resource: 'gold' | 'troops'; amount: number }
  | { kind: 'closeTrade'; playerId: number; with: number }
  | { kind: 'embargo'; playerId: number; with: number; on: boolean }
  | { kind: 'target'; playerId: number; with: number }
  | { kind: 'emoji'; playerId: number; to: number; emoji: number }

/**
 * How one bot plays
 * @typedef {Object} ConcordatBotProfile
 */

export interface ConcordatBotProfile {
  level: ConcordatBotLevelName
  personality: ConcordatBotPersonalityName
  // Seconds between two decisions
  thinkSeconds: number[]
  // Troops on free & rival land
  freePercent: number
  attackPercent: number
  // Rival troops needed before attack
  needRatio: number
  // Share of troops kept home
  reserve: number
  // Troop ceiling waking a push
  trigger: number
  maxBuildings: number
  // 1 when it researches
  researches: number
  answers: number
  betrays: number
  sails: number
  opportunity: number
  // Ports it raises
  ports: number
  warships: number
  build: ConcordatBuildingKind[]
  techPath: ConcordatTechPath
  // Weights of the personality
  aggression: number
  trade: number
  loyalty: number
  betray: number
  alliance: number
}
