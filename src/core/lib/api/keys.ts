/**
 * Single source of every cache key
 * @type {Record<string, (...parts: string[]) => readonly unknown[]>}
 */

export const QUERY_KEYS = {
  latestRelease: ['latestRelease'] as const,
  liveCoordinators: (liveId: string) => ['live-coordinators', liveId] as const,
  liveReinforcement: (liveId: string) => ['live-reinforcement', liveId] as const,
  recruitmentHistoryAll: ['recruitment', 'history'] as const,
  search: (term: string) => ['search', term] as const,
  assistant: (term: string, pathname: string) => ['assistant', term, pathname] as const,
  mentionable: (term: string) => ['mentionable', term] as const,
  notifications: (size: number) => ['notifications', size] as const,
  calendar: (from: string, to: string, sessionId?: string) =>
    ['calendar', from, to, sessionId ?? null] as const,
  access: (youtuberId: string | null) => ['access', youtuberId] as const,
  accessSimulation: (query: string) => ['access', 'simulation', query] as const,
  sanctions: (youtuberId: string, levelId: string | null) =>
    ['sanctions', youtuberId, levelId] as const,
  sanctionOffense: (id: string) => ['sanctions', 'offense', id] as const,
  reviewDesk: (juniorId: string) => ['academy', 'review-desk', juniorId] as const,
  blockQuiz: (blockId: string) => ['academy', 'quiz', blockId] as const,
  liveOwnFigures: ['lives', 'own-figures'] as const,
  liveRoster: (liveId: string) => ['lives', 'roster', liveId] as const,
  liveRosterWithLeadership: (liveId: string) => ['lives', 'roster', liveId, 'leadership'] as const,
  liveEmotes: (liveId: string) => ['lives', 'emotes', liveId] as const,
  liveInspect: (liveId: string, accountId: string) =>
    ['lives', 'inspect', liveId, accountId] as const,
  exerciseLinks: (candidateId: string) => ['recruitment', 'exercises', candidateId] as const,
  recruitmentHistory: (filters: Record<string, string | boolean>) =>
    ['recruitment', 'history', filters] as const,
  academyHistory: (filters: Record<string, string>) => ['academy', 'history', filters] as const,
  workComments: (kind: string, id: string) => ['work', 'comments', kind, id] as const,
  playProfile: ['play', 'profile'] as const,
  playActivities: ['play', 'activities'] as const,
  playLevels: ['play', 'levels'] as const,
  playAdminLogs: (filters: Record<string, string>) => ['play', 'admin', 'logs', filters] as const,
  playCard: (id: string) => ['play', 'card', id] as const,
  playFriendSearch: (term: string) => ['play', 'friends', 'search', term] as const,
  liveBan: (liveId: string, viewerId: string) => ['lives', 'ban', liveId, viewerId] as const,
  liveViewer: (liveId: string, viewerId: string) => ['lives', 'viewer', liveId, viewerId] as const,
  liveViewerComments: (liveId: string, viewerId: string) =>
    ['lives', 'viewer-comments', liveId, viewerId] as const,
  liveSharedWords: (liveId: string) => ['lives', 'shared-words', liveId] as const,
  liveViewerChat: (liveId: string, viewerId: string) =>
    ['lives', 'viewer-chat', liveId, viewerId] as const,
  liveFocus: (liveId: string) => ['lives', 'focus', liveId] as const,
  livePanel: (youtuberId: string, panel: string, levelId: string | null) =>
    ['lives', 'panel', youtuberId, panel, levelId] as const,
  pages: ['pages'] as const,
  pageCategories: ['pages', 'categories'] as const,
  page: (id: string) => ['pages', 'detail', id] as const,
  pageSharing: (id: string) => ['pages', 'sharing', id] as const,
  pageComments: (id: string) => ['pages', 'comments', id] as const,
  pageRevisions: (id: string) => ['pages', 'revisions', id] as const,
  pageRevision: (id: string, versionId: string) => ['pages', 'revisions', id, versionId] as const,
  pageSearch: (term: string) => ['pages', 'search', term] as const,
  pageTrash: ['pages', 'trash'] as const,
  unban: ['unban'] as const,
  unbanRequests: (filters: Record<string, string>) => ['unban', 'requests', filters] as const,
  unbanRequest: (id: string) => ['unban', 'request', id] as const,
  unbanHistory: (id: string) => ['unban', 'history', id] as const,
  unbanForm: ['unban', 'form'] as const,
  unbanVersions: ['unban', 'versions'] as const,
} as const
