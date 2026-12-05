import type { ModerationKind, ModerationOrigin, ModerationStatus } from '@prisma/client'
import type { LivePlatformName } from '@/utils/constants/live/lives'

/**
 * Report page log line
 * @typedef {Object} LiveLogLine
 */

export interface LiveLogLine {
  id: string
  kind: ModerationKind
  actorKey: string
  actorName: string
  isMember: boolean
  targetLogin: string | null
  durationSeconds: number | null
  reason: string | null
  excerpt: string | null
  origin: ModerationOrigin
  status: ModerationStatus
  liveconLevel: number | null
  occurredAt: string
}

/**
 * Live time moderated versus hours given
 * @typedef {Object} LiveSpan
 * @property {number} seconds - Time moderated
 * @property {string} from - ISO first start
 * @property {string} to - ISO last end
 * @property {{ from: string, to: string } | null} declared - Hours given on the roll-call
 * @property {boolean} isAbsent - Gave hours but never came
 * @property {number} extraSeconds - Time moderated outside the hours given
 */

export interface LiveSpan {
  seconds: number
  from: string
  to: string
  declared: { from: string; to: string } | null
  isAbsent: boolean
  extraSeconds: number
}

/**
 * Time one member moderated a live
 * @typedef {Object} LiveModTime
 * @property {string} accountId - Member
 * @property {string} name - Display name
 * @property {string | null} avatar - Avatar address
 * @property {string | null} outside - Origin outside the Live team
 * @property {{ requestedBy: string | null } | null} reinforcement - Called in on the day
 */

export interface LiveModTime extends LiveSpan {
  accountId: string
  name: string
  avatar: string | null
  outside: string | null
  reinforcement: { requestedBy: string | null } | null
}

/**
 * One live a member moderated
 * @typedef {Object} MemberLiveSummary
 * @property {string | null} creatorAvatar - Creator's avatar address
 * @property {string} title - Title of the live
 * @property {LiveSpan | null} span - Time they moderated it
 * @property {boolean} isReinforcement - Called in on the day
 */

export interface MemberLiveSummary {
  liveId: string
  creator: string
  creatorAvatar: string | null
  title: string
  platform: LivePlatformName
  startedAt: string
  activeSeconds: number
  visibleSeconds: number
  span: LiveSpan | null
  isReinforcement: boolean
  kinds: { kind: ModerationKind; count: number }[]
  lines: LiveLogLine[]
}

/**
 * Moderation side of a member's file
 * @typedef {Object} MemberModerationView
 * @property {number} windowSeconds - Time spent in Mod View
 * @property {number} windowActiveSeconds - Time actually acting over the window
 * @property {number} windowLives - Lives joined over the window
 * @property {MemberLiveSummary[]} lives - Latest lives
 */

export interface MemberModerationView {
  windowSeconds: number
  windowActiveSeconds: number
  windowLives: number
  lives: MemberLiveSummary[]
}

/**
 * Live being moderated
 * @typedef {Object} ModeratingNowView
 * @property {string} title - Live title
 * @property {LivePlatformName} platform - Broadcasting platform
 */

export interface ModeratingNowView {
  title: string
  platform: LivePlatformName
}
