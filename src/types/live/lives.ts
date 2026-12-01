import type { LiveAccess } from '@/core/lib/lives/rules/access'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import type { MemoraRank } from '@/types/live/chat'
import type { SeatEmblem } from '@/types/live/modview'
import type { LivePlatformName, LiveStatusName } from '@/utils/constants/live/lives'
import type { PermissionName } from '@/utils/constants/access/permissions'
import type { AttendanceStatusName } from '@/utils/constants/organisation/workflow'
import type { LiveCoordinatorSeat, LiveGap } from '@/types/live/coordination'
import type { MemberLiveSummary } from '@/types/live/moderation'

/**
 * One member seated on a live
 * @typedef {Object} LivePerson
 * @property {string} id - Account identifier
 * @property {string} name - Display name
 * @property {string | null} avatar - Avatar address
 * @property {boolean} [isReinforcement] - Called in on the day
 * @property {MemoraRank} [rank] - Memora rank, none for a Junior
 * @property {boolean} [isReferent] - Holds the referent seat of an active Junior
 * @property {SeatEmblem} [emblem] - Role and functions, for the glyphs
 */

export interface LivePerson {
  id: string
  name: string
  avatar: string | null
  isReinforcement?: boolean
  rank?: MemoraRank
  isReferent?: boolean
  emblem?: SeatEmblem
}

/**
 * One live as the Livecon page reads it
 * @typedef {Object} LiveView
 */

export interface LiveView {
  id: string
  // Calendar entry the live is filed under
  calendarEventId: string | null
  // Open to enter, too early, or over
  access: LiveAccess
  // ISO moment the doors open, before the planned start
  opensAt: string
  // Closed before its planned end, a Responsable or Coordinator may put it back
  canReopen: boolean
  title: string
  platform: LivePlatformName
  status: LiveStatusName
  youtuber: { id: string; name: string; avatar: string | null; banner?: string | null }
  plannedStartAt: string
  plannedEndAt: string | null
  startedAt: string | null
  endedAt: string | null
  announcedBy: LivePerson | null
  coordinators: LiveCoordinatorSeat[]
  // Stretches nobody agreed to coordinate
  gaps: LiveGap[]
  // Viewer holds the coordinator rights right now
  isCoordinating: boolean
  // Instructions of the responsables
  instructions: string
  // Viewer's own answer to the roll-call, none when not convened
  myAttendance: AttendanceStatusName | null
  // Hours the viewer gave with their Present, none when not given
  myHours: { from: string; to: string } | null
  // Responsables and Admins convened on it
  responsables: LivePerson[]
  members: LivePerson[]
  liveconLevel: { level: number; name: string; icon: IconName | null; accent: string | null } | null
  // Permissions the viewer holds on this live
  permissions: PermissionName[]
}

/**
 * Live state the rail and the home read
 * @typedef {Object} LiveBeacon
 * @property {LiveStatusName} status - Most advanced open status
 * @property {{ id: string, creator: string, status: LiveStatusName, plannedStartAt: string }[]} lives - Open lives
 */

export interface LiveBeacon {
  status: LiveStatusName
  lives: {
    id: string
    creatorId: string
    creator: string
    creatorAvatar: string | null
    platform: LivePlatformName
    status: LiveStatusName
    plannedStartAt: string
    // Called in as reinforcement
    isReinforcement: boolean
  }[]
  // Live on air the viewer was not told about yet
  unseenStart: { id: string; creator: string } | null
}

/**
 * One member on a live's roll-call
 * @typedef {Object} LiveRosterPerson
 * @property {string} id - Account identifier
 * @property {string} name - Display name
 * @property {string | null} avatar - Avatar address
 * @property {AttendanceStatusName} status - Answer in force
 * @property {boolean} isJunior - Counted for a PIM
 * @property {string | null} plannedFrom - ISO hour they said they would be there, for coordinators and Responsables
 * @property {boolean} isReinforcement - Called in on the day
 */

export interface LiveRosterPerson {
  id: string
  name: string
  avatar: string | null
  status: AttendanceStatusName
  isJunior: boolean
  plannedFrom: string | null
  isReinforcement: boolean
}

/**
 * Roll-call of one live
 * @typedef {Object} LiveRoster
 * @property {string} liveId - Live identifier
 * @property {boolean} canManage - Viewer may move people
 * @property {string[]} connectedIds - Members with a Mod View open
 * @property {Record<string, string>} arrivals - ISO arrival of each connected member
 * @property {LiveRosterPerson[]} people - Convened members
 */

export interface LiveRoster {
  liveId: string
  canManage: boolean
  connectedIds: string[]
  arrivals: Record<string, string>
  people: LiveRosterPerson[]
}

/**
 * One Focus open on a live
 * @typedef {Object} LiveFocusView
 * @property {string} id - Focus identifier
 * @property {string} watcherId - Follower
 * @property {string} watcherName - Follower name
 * @property {string} targetId - Member followed
 * @property {string} targetName - Their name
 * @property {string | null} targetLogin - Their platform login
 * @property {string} startedAt - ISO start
 */

export interface LiveFocusView {
  id: string
  watcherId: string
  watcherName: string
  targetId: string
  targetName: string
  targetLogin: string | null
  startedAt: string
}

/**
 * One figure of the Live hub, the last 30 days against the 30 before
 * @typedef {Object} LiveHubFigure
 * @property {'infractions' | 'time' | 'messages' | 'lives' | 'moderators'} key - What it counts
 * @property {number} value - Last 30 days
 * @property {number} previous - The 30 days before
 */

export interface LiveHubFigure {
  key: 'infractions' | 'time' | 'messages' | 'lives' | 'moderators'
  value: number
  previous: number
}

/**
 * Live of a creator the hub points at
 * @typedef {Object} LiveHubLive
 * @property {string} id - Live identifier
 * @property {string} title - Title
 * @property {LivePlatformName} platform - Platform
 * @property {boolean} isOnAir - Running now
 * @property {string} plannedStartAt - ISO planned start
 * @property {string | null} plannedEndAt - ISO planned end
 */

export interface LiveHubLive {
  id: string
  title: string
  platform: LivePlatformName
  isOnAir: boolean
  plannedStartAt: string
  plannedEndAt: string | null
}

/**
 * Everything the Live hub shows for one creator
 * @typedef {Object} LiveHubCreator
 * @property {string} id - Creator identifier
 * @property {string} name - Creator name
 * @property {string | null} avatarUrl - Portrait
 * @property {string | null} banner - Banner picture
 * @property {LiveHubFigure[]} figures - Four figures of the member
 * @property {LiveHubFigure[]} team - Figures of the whole team
 * @property {MemberLiveSummary[]} recent - Latest lives the member moderated
 * @property {LiveHubLive | null} live - Live on air, else the next planned one
 */

export interface LiveHubCreator {
  id: string
  name: string
  avatarUrl: string | null
  banner: string | null
  accent: string | null
  figures: LiveHubFigure[]
  team: LiveHubFigure[]
  recent: MemberLiveSummary[]
  live: LiveHubLive | null
}

/**
 * Creator in Mod View
 * @typedef {Object} ModViewCreator
 * @property {string} id - Creator identifier
 * @property {string} name - Creator name
 * @property {string | null} avatar - Creator portrait
 * @property {string | null} liveId - Open or announced live
 * @property {boolean} isActive - Live is on air
 */

export interface ModViewCreator {
  id: string
  name: string
  avatar: string | null
  liveId: string | null
  isActive: boolean
}

/**
 * What the assistant needs to plan a live
 * @typedef {Object} LivePlanning
 * @property {{ platform: LivePlatformName, templateId: string, isSoon: boolean }[]} platforms - Calendar model per platform
 * @property {{ id: string, name: string }[]} creators - Creators the member may announce for
 */

export interface LivePlanning {
  platforms: { platform: LivePlatformName; templateId: string; isSoon: boolean }[]
  creators: { id: string; name: string }[]
}
