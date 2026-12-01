import type { PlayGameName } from '@/utils/constants/games/play'

/**
 * Player of a group
 * @typedef {Object} PlayGroupMemberView
 */

export interface PlayGroupMemberView {
  accountId: string
  name: string
  avatarUrl: string | null
  isHost: boolean
  isMe: boolean
}

/**
 * Game a member would like to play
 * @typedef {Object} PlayGroupProposalView
 */

export interface PlayGroupProposalView {
  id: string
  game: PlayGameName
  by: { name: string; avatarUrl: string | null }
  isMine: boolean
}

/**
 * Group of the viewer
 * @typedef {Object} PlayGroupView
 */

export interface PlayGroupView {
  id: string
  name: string
  isHost: boolean
  members: PlayGroupMemberView[]
  // Called by the host, not answered yet
  invited: { accountId: string; name: string; avatarUrl: string | null }[]
  proposals: PlayGroupProposalView[]
  messages: PlayGroupMessageView[]
  quest: PlayGroupQuestView | null
}

/**
 * Quest of a group, counted over the members present at its start
 * @typedef {Object} PlayGroupQuestView
 */

export interface PlayGroupQuestView {
  id: string
  key: string
  title: string
  hint: string
  target: number
  xp: number
  done: number
  isDone: boolean
  // False for someone who arrived after the start
  isEligible: boolean
  // When the target was reached, null while running
  completedAt: string | null
  feats: { accountId: string; count: number }[]
}

/**
 * Line of a group chat
 * @typedef {Object} PlayGroupMessageView
 */

export interface PlayGroupMessageView {
  id: string
  body: string
  createdAt: string
  // Game this line invites to, with its table
  game: PlayGameName | null
  sessionId: string | null
  author: { accountId: string; name: string; avatarUrl: string | null }
  isMine: boolean
}

/**
 * What the group did together, and what each member brought
 * @typedef {Object} PlayGroupStatsView
 */

export interface PlayGroupStatsView {
  // Finished tables shared by two members or more
  together: number
  played: number
  wins: number
  questsDone: number
  favourite: PlayGameName | null
  members: { accountId: string; played: number; wins: number; xp: number }[]
}

/**
 * Line of the group journal
 * @typedef {Object} PlayGroupActionView
 */

export interface PlayGroupActionView {
  id: string
  kind: 'joined' | 'quest' | 'questDone' | 'game'
  at: string
  who: string | null
  // Quest title or game
  what: string | null
}

/**
 * Statistics and journal of a group
 * @typedef {Object} PlayGroupOverview
 */

export interface PlayGroupOverview {
  stats: PlayGroupStatsView
  actions: PlayGroupActionView[]
}

/**
 * Call to join a group
 * @typedef {Object} PlayGroupInvitationView
 */

export interface PlayGroupInvitationView {
  id: string
  groupName: string
  host: { name: string; avatarUrl: string | null }
}

/**
 * What the group tab shows
 * @typedef {Object} PlayGroupState
 */

export interface PlayGroupState {
  groups: PlayGroupView[]
  invitations: PlayGroupInvitationView[]
}
