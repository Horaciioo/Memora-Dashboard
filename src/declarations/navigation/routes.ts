import { MANAGEMENT_BASE } from '@/declarations/management/pages'
import { BLOCK_HASH_PREFIX } from '@/declarations/pages/editor'

// Picker opens on fresh table
export const PLAY_INVITE_QUERY = 'invite'

/**
 * Every addressable route
 * @type {Record<string, string | ((id: string) => string)>}
 */

export const ROUTES = {
  home: '/',
  login: '/login',
  privacy: '/privacy',
  offline: '/offline',
  integration: (token: string) => `/integration/${token}`,
  // Install link to share
  app: '/app',
  welcome: '/welcome',
  welcomeLink: (token: string) => `/welcome/${token}`,
  exercise: (token: string) => `/exercise/${token}`,
  dashboard: '/dashboard',
  members: '/members',
  management: MANAGEMENT_BASE,
  member: (id: string) => `/members/${id}`,
  projects: '/projects',
  project: (id: string) => `/projects/${id}`,
  tasks: '/tasks',
  task: (id: string) => `/tasks/${id}`,
  meetings: '/meetings',
  announcements: '/communications',
  meeting: (id: string) => `/meetings/${id}`,
  absences: '/absences',
  lives: '/lives',
  livesOf: (creatorId: string) => `/lives?creator=${creatorId}`,
  modView: '/mod-view',
  live: (id: string) => `/lives/${id}`,
  liveReport: (id: string) => `/lives/${id}/report`,
  liveCreatorReport: (id: string) => `/lives/${id}/creator-report`,
  calendar: '/calendar',
  calendarEvent: (id: string) => `/calendar?event=${id}`,
  // Calendar opens on template form
  calendarNew: (preset: string) => `/calendar?template=${preset}`,
  // Grid opened on a day
  calendarDay: (day: string, layer?: string) =>
    `/calendar?day=${day}${layer ? `&layer=${layer}` : ''}`,
  trainings: '/trainings',
  training: (id: string) => `/trainings/${id}`,
  academy: '/academy',
  session: (id: string) => `/academy/${id}`,
  legacy: '/legacy',
  legacyTrack: (id: string) => `/legacy/${id}`,
  junior: (sessionId: string, juniorId: string) => `/academy/${sessionId}/${juniorId}`,
  recruitments: '/recruitments',
  recruitment: (id: string) => `/recruitments/${id}`,
  candidate: (sessionId: string, candidateId: string) =>
    `/recruitments/${sessionId}/${candidateId}`,
  candidateBilan: (sessionId: string, candidateId: string) =>
    `/recruitments/${sessionId}/${candidateId}?tab=report`,
  interview: (sessionId: string, candidateId: string) =>
    `/recruitments/${sessionId}/${candidateId}/interview`,
  sanctions: '/moderation/sanctions',
  discordSanctions: '/moderation/discord',
  marsha: '/moderation/marsha',
  unban: '/moderation/unban',
  unbanEdit: '/moderation/unban/edit',
  unbanRequest: (id: string) => `/moderation/unban/${id}`,
  unbanPublic: (slug: string) => `/${slug}/contest`,
  intelligence: '/intelligence',
  intelligenceApp: '/intelligence/app',
  notifications: '/notifications',
  administration: '/administration',
  maturity: '/maturity',
  changelog: '/changelog',
  status: '/status',
  play: '/play',
  playGame: (slug: string) => `/play/${slug}`,
  playGroup: '/play/group',
  playGroupRoom: (groupId: string) => `/play/group/${groupId}`,
  playFeed: '/play/feed',
  playLive: '/play/live',
  playOnline: '/play/online',
  playStats: '/play/stats',
  playSettings: '/play/settings',
  playAdmin: '/play/admin',
  playAdminGames: '/play/admin/games',
  playAdminBoosts: '/play/admin/boosts',
  playAdminSettings: '/play/admin/settings',
  playAdminLogs: '/play/admin/logs',
  playAdminStats: '/play/admin/stats',
  playAdminPlayer: (id: string) => `/play/admin/${id}`,
  playStatsGame: (slug: string) => `/play/stats?game=${slug}`,
  playHistory: (game?: string, cursor?: string) => {
    const query = new URLSearchParams()
    if (game) query.set('game', game)
    if (cursor) query.set('cursor', cursor)
    const text = query.toString()

    return text ? `/play/history?${text}` : '/play/history'
  },
  playTrophies: '/play/trophies',
  playQuests: '/play/quests',
  playRanking: (slug?: string) => (slug ? `/play/ranking?game=${slug}` : '/play/ranking'),
  playPlayer: (id: string) => `/play/players/${id}`,
  playPlayerGame: (id: string, slug: string) => `/play/players/${id}/${slug}`,
  playSession: (id: string) => `/play/sessions/${id}`,
  playSessionInvite: (id: string) => `/play/sessions/${id}?${PLAY_INVITE_QUERY}=1`,
  playJoinCode: (code: string) => `/play/join/${code}`,
  preferences: '/preferences',
  settings: '/settings',
  teams: '/settings/creators',
  whitelist: '/settings/whitelist',
  settingsSection: (section: string) => `/settings/${section}`,
  settingsRecord: (section: string, id: string) => `/settings/${section}/${id}`,
  system: '/system',
  storage: '/system/storage',
  journal: '/system/logs',
  queues: '/system/queues',
  push: '/system/push',
  mail: '/system/mail',
  probes: '/system/probes',
  analytics: '/system/activity',
  health: '/system/health',
  privileged: '/system/employees',
  systemPages: '/system/pages',
  features: '/system/features',
  pages: '/pages',
  page: (id: string) => `/pages/${id}`,
  pageBlock: (id: string, blockId: string) => `/pages/${id}${BLOCK_HASH_PREFIX}${blockId}`,
  pagesTrash: '/pages/trash',
} as const

/**
 * Query flag for finished course
 * @type {string}
 */

export const TRAININGS_DONE_PARAM = 'completed'
