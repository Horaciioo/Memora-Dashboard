import type { GolfPowerName, GolfSurfaceName } from '@/utils/constants/games/play'

// Point on the course
export type GolfPoint = readonly [number, number]

// Course edges
export type GolfEdge = 'n' | 'e' | 's' | 'w'

// Wind blowing half of period seconds
export interface GolfCycle {
  period: number
  phase?: number
}

/**
 * Walkable slab of a hole
 * @typedef {Object} GolfPadLayout
 */

export interface GolfPadLayout {
  // South west corner
  at: GolfPoint
  // Width along x
  size: GolfPoint
  height?: number
  // Height on far axis edge
  rise?: { axis: 'x' | 'z'; to: number }
  surface?: GolfSurfaceName
  // Edges without a rail
  open?: string
  // Boost direction
  push?: GolfPoint
  // Edges walled with glass
  glass?: string
  // Cushioned edges kick ball back
  bouncy?: string
  // Floor & walls unseen
  hidden?: boolean
}

/**
 * Free standing wall
 * @typedef {Object} GolfRailLayout
 */

export interface GolfRailLayout {
  from: GolfPoint
  to: GolfPoint
  // Ball side opposite of outward
  out: GolfPoint
  isGlass?: boolean
  isBouncy?: boolean
}

/**
 * Hole worth points
 * @typedef {Object} GolfCupLayout
 */

export interface GolfCupLayout {
  at: GolfPoint
  points: number
}

/**
 * Hole as drawn in course file
 * @typedef {Object} GolfHoleLayout
 */

export interface GolfHoleLayout {
  tee: GolfPoint
  cup: GolfPoint
  pads: GolfPadLayout[]
  // Strokes expected
  par?: number
  // Scoring holes
  cups?: GolfCupLayout[]
  // Points won by first ball holed
  timeBonus?: number
  rails?: GolfRailLayout[]
  blocks?: { at: GolfPoint; size: GolfPoint; isHidden?: boolean }[]
  bumpers?: { at: GolfPoint; radius: number; isHidden?: boolean }[]
  spinners?: { at: GolfPoint; length: number; speed: number; phase?: number }[]
  orbs?: GolfPoint[]
  // Ring in
  portals?: { from: GolfPoint; to: GolfPoint; heading?: number }[]
  vortexes?: { at: GolfPoint; radius: number }[]
  // Blowing zone
  fans?: { at: GolfPoint; size: GolfPoint; push: GolfPoint; cycle?: GolfCycle }[]
  // Post rising every period seconds
  totems?: { at: GolfPoint; radius: number; period: number; phase?: number }[]
}

/**
 * Slab ready for physics
 * @typedef {Object} GolfPad
 */

export interface GolfPad {
  isHidden?: boolean
  x0: number
  x1: number
  z0: number
  z1: number
  // Height at the south west corner
  h: number
  gx: number
  gz: number
  surface: GolfSurfaceName
  push: GolfPoint | null
}

/**
 * Solid segment
 * @typedef {Object} GolfWall
 */

export interface GolfWall {
  ax: number
  az: number
  bx: number
  bz: number
  // Floor height at each end
  fa: number
  fb: number
  // Height above the floor
  top: number
  // Rail
  kind: 'rail' | 'cliff' | 'block'
  // Outward of the slab guarded
  nx: number
  nz: number
  // See through
  isGlass?: boolean
  // Kicks the ball back faster
  isBouncy?: boolean
  // Unseen with its floor
  isHidden?: boolean
  // End opening onto a neighbour
  cutA?: boolean
  cutB?: boolean
}

/**
 * Round obstacle
 * @typedef {Object} GolfCircle
 */

export interface GolfCircle {
  id: string
  x: number
  z: number
  r: number
  // Shown only when ball comes close
  isHidden?: boolean
}

/**
 * Scoring hole
 * @typedef {Object} GolfCup
 */

export interface GolfCup {
  x: number
  z: number
  points: number
  // Ground height at the rim
  floor: number
}

/**
 * Bar turning on its middle
 * @typedef {Object} GolfSpinner
 */

export interface GolfSpinner {
  x: number
  z: number
  length: number
  // Radians per second
  speed: number
  phase: number
  floor: number
}

/**
 * Pair of rings
 * @typedef {Object} GolfPortal
 */

export interface GolfPortal {
  id: string
  from: GolfPoint
  to: GolfPoint
  // Exit heading
  heading: number | null
}

/**
 * Blowing zone
 * @typedef {Object} GolfFan
 */

export interface GolfFan {
  x0: number
  x1: number
  z0: number
  z1: number
  // Unit wind
  push: GolfPoint
  // Blows half of every period
  period?: number
  phase?: number
}

/**
 * Post up half the time
 * @typedef {Object} GolfTotem
 */

export interface GolfTotem extends GolfCircle {
  period: number
  phase: number
  floor: number
}

/**
 * Rectangle box obstacle
 * @typedef {Object} GolfBlock
 */

export interface GolfBlock {
  x0: number
  x1: number
  z0: number
  z1: number
  floor: number
  // Ground at each corner
  corners: number[]
  isHidden?: boolean
}

/**
 * Hole ready for physics & drawing
 * @typedef {Object} GolfHole
 */

export interface GolfHole {
  tee: GolfPoint
  cup: GolfPoint
  // Every hole
  cups: GolfCup[]
  // Holes worth points rather than strokes
  isScoring: boolean
  // Points won by first ball holed
  timeBonus?: number
  // Strokes expected
  par: number | null
  pads: GolfPad[]
  walls: GolfWall[]
  blocks: GolfBlock[]
  bumpers: GolfCircle[]
  spinners: GolfSpinner[]
  orbs: GolfPoint[]
  portals: GolfPortal[]
  vortexes: GolfCircle[]
  fans: GolfFan[]
  totems: GolfTotem[]
  bounds: { x0: number; x1: number; z0: number; z1: number }
}

/**
 * Power acting on a ball
 * @typedef {Object} GolfEffect
 */

export interface GolfEffect {
  power: GolfPowerName
  // Server ms it wears off
  until?: number
  // Shots left
  shots?: number
  // Balls a bumper can send back
  lives?: number
  from?: string
  // Server ms it was played
  castAt?: number
  // Waits for this
  armsOn?: GolfArming
}

// Ball stopping at a server ms
export type GolfArming = { at: number } | { hole: number }

/**
 * Power laid on the course
 * @typedef {Object} GolfHazard
 */

export interface GolfHazard {
  id: string
  power: GolfPowerName
  x: number
  z: number
  ownerId: string
  until?: number
  lives?: number
  // Server ms laid
  laidAt?: number
  // Drift or wind
  vx?: number
  vz?: number
  armsOn?: GolfArming
}

/**
 * Ball already rolling on replay
 * @typedef {Object} GolfBallMotion
 */

export interface GolfBallMotion {
  vx: number
  vz: number
  vy: number
  y: number
}

/**
 * Ball taking part in a shot
 * @typedef {Object} GolfBallInput
 */

export interface GolfBallInput {
  id: string
  x: number
  z: number
  effects: GolfEffect[]
  // Free hand for an orb
  canPick: boolean
}

/**
 * Everything one shot is played from
 * @typedef {Object} GolfShotInput
 */

export interface GolfShotInput {
  hole: GolfHole
  // Server ms of the stroke
  at: number
  // Server ms the hole opened
  holeStart: number
  shooterId: string
  angle: number
  power: number
  balls: GolfBallInput[]
  hazards: GolfHazard[]
  // Server ms each orb is back
  orbs: number[]
  collisions: boolean
  // Balls rolling on
  motions?: Record<string, GolfBallMotion>
  // Outcome only
  isProbe?: boolean
}

// What shot makes heard or seen
export type GolfEventKind =
  | 'hit'
  | 'wall'
  | 'ball'
  | 'bumper'
  | 'boost'
  | 'spinner'
  | 'cup'
  | 'lip'
  | 'fall'
  | 'splash'
  | 'orb'
  | 'full'
  | 'land'
  | 'portal'
  | 'vortex'
  | 'totem'

/**
 * Moment of a shot
 * @typedef {Object} GolfShotEvent
 */

export interface GolfShotEvent {
  // Frame index
  f: number
  kind: GolfEventKind
  id: string
  // Impact speed
  strength: number
}

/**
 * Where a moved ball ends
 * @typedef {Object} GolfBallOutcome
 */

export interface GolfBallOutcome {
  x: number
  z: number
  isHoled: boolean
  hasFallen: boolean
}

/**
 * Played shot
 * @typedef {Object} GolfShotResult
 */

export interface GolfShotResult {
  frameMs: number
  frames: number
  // Centimetre x
  paths: Record<string, number[]>
  outcomes: Record<string, GolfBallOutcome>
  events: GolfShotEvent[]
  // Hits per laid bumper
  bumperHits: Record<string, number>
  pickups: { id: string; orb: number; at: number }[]
  // Ball sent off by a flash
  flashId: string | null
}
