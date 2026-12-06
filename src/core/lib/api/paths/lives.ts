import { SANCTION_PARAMS } from '@/declarations/sanctions/params'

/**
 * API paths of the lives feature
 * @type {object}
 */

export const LIVES_ROUTES = {
  // Lives
  livecon: '/api/livecon',
  lives: '/api/lives',
  livesStream: '/api/lives/stream',
  livePlanning: '/api/lives/planning',
  liveOwnFigures: '/api/lives/me/stats',
  /**
   * Live path
   * @param id - Entity ID
   * @return - Route path
   */

  live: (id: string) => `/api/lives/${id}`,
  /**
   * Live gesture path
   * @param id - Entity ID
   * @param actionId - Action ID
   * @return - Route path
   */

  liveGesture: (id: string, actionId: string) => `/api/lives/${id}/gestures/${actionId}`,
  /**
   * Live mod time path
   * @param id - Entity ID
   * @param accountId - Account ID
   * @return - Route path
   */

  liveModTime: (id: string, accountId: string) => `/api/lives/${id}/time/${accountId}`,
  /**
   * Live mod view path
   * @param id - Entity ID
   * @return - Route path
   */

  liveModView: (id: string) => `/api/lives/${id}/modview`,
  /**
   * Live emotes path
   * @param id - Entity ID
   * @return - Route path
   */

  liveEmotes: (id: string) => `/api/lives/${id}/emotes`,
  /**
   * Live avatars path
   * @param id - Entity ID
   * @param ids - Account IDs
   * @return - Route path
   */

  liveAvatars: (id: string, ids: string[]) =>
    `/api/lives/${id}/avatars?ids=${ids.map(encodeURIComponent).join(',')}`,
  /**
   * Live feed path
   * @param id - Entity ID
   * @return - Route path
   */

  liveFeed: (id: string) => `/api/lives/${id}/stream`,
  /**
   * Live presence path
   * @param id - Entity ID
   * @return - Route path
   */

  livePresence: (id: string) => `/api/lives/${id}/presence`,
  /**
   * Live reinforcement path
   * @param id - Entity ID
   * @return - Route path
   */

  liveReinforcement: (id: string) => `/api/lives/${id}/reinforcement`,
  /**
   * Live reopen path
   * @param id - Entity ID
   * @return - Route path
   */

  liveReopen: (id: string) => `/api/lives/${id}/reopen`,
  /**
   * Live coordinators path
   * @param id - Entity ID
   * @return - Route path
   */

  liveCoordinators: (id: string) => `/api/lives/${id}/coordinators`,
  /**
   * Live mod stop path
   * @param id - Entity ID
   * @return - Route path
   */

  liveModStop: (id: string) => `/api/lives/${id}/stop`,
  /**
   * Live roster path
   * @param id - Entity ID
   * @return - Route path
   */

  liveRoster: (id: string) => `/api/lives/${id}/roll-call`,
  liveRosterWithLeadership: (id: string) => `/api/lives/${id}/roll-call?leadership=1`,
  /**
   * Live coordination path
   * @param id - Entity ID
   * @return - Route path
   */

  liveCoordination: (id: string) => `/api/lives/${id}/coordination`,
  /**
   * Live instructions path
   * @param id - Entity ID
   * @return - Route path
   */

  liveInstructions: (id: string) => `/api/lives/${id}/instructions`,
  /**
   * Live viewer path
   * @param id - Entity ID
   * @param viewerId - Viewer ID
   * @return - Route path
   */

  liveViewer: (id: string, viewerId: string) => `/api/lives/${id}/viewers/${viewerId}`,
  /**
   * Live ban path
   * @param id - Entity ID
   * @param viewerId - Viewer ID
   * @return - Route path
   */

  liveBan: (id: string, viewerId: string) => `/api/lives/${id}/banned/${viewerId}`,
  /**
   * Live viewer comments path
   * @param id - Entity ID
   * @param viewerId - Viewer ID
   * @return - Route path
   */

  liveViewerComments: (id: string, viewerId: string) =>
    `/api/lives/${id}/viewers/${viewerId}/comments`,
  /**
   * Live shared words path
   * @param id - Entity ID
   * @param [wordId] - Word ID
   * @return - Route path
   */

  liveSharedWords: (id: string, wordId?: string) =>
    `/api/lives/${id}/shared-words${wordId ? `/${wordId}` : ''}`,
  /**
   * Live viewer chat path
   * @param id - Entity ID
   * @param viewerId - Viewer ID
   * @param [cursor] - Page cursor
   * @return - Route path
   */

  liveViewerChat: (id: string, viewerId: string, cursor?: string | null) =>
    `/api/lives/${id}/viewers/${viewerId}/chat${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''}`,
  /**
   * Live inspect path
   * @param id - Entity ID
   * @param accountId - Account ID
   * @return - Route path
   */

  liveInspect: (id: string, accountId: string) => `/api/lives/${id}/moderators/${accountId}`,
  /**
   * Mod view preferences path
   * @param [liveId] - Live ID
   * @return - Route path
   */

  modViewPreferences: (liveId?: string | null) =>
    `/api/modview/preferences${liveId ? `?live=${encodeURIComponent(liveId)}` : ''}`,
  /**
   * Live focus path
   * @param id - Entity ID
   * @return - Route path
   */

  liveFocus: (id: string) => `/api/lives/${id}/focus`,
  /**
   * Live directives path
   * @param id - Entity ID
   * @return - Route path
   */

  liveDirectives: (id: string) => `/api/lives/${id}/directives`,
  /**
   * Live team chat path
   * @param id - Entity ID
   * @param scope - Chat scope
   * @param [cursor] - Page cursor
   * @return - Route path
   */

  liveTeamChat: (id: string, scope: string, cursor?: string | null) =>
    `/api/lives/${id}/team-chat?${new URLSearchParams({ scope, ...(cursor ? { cursor } : {}) })}`,
  /**
   * Sanctions path
   * @param youtuberId - Creator ID
   * @param panel - Panel key
   * @param [levelId] - Level ID
   * @param [replace] - Replace flag
   * @return - Route path
   */

  sanctions: (youtuberId: string, panel: string, levelId?: string | null, replace = false) =>
    `/api/sanctions?${new URLSearchParams({
      [SANCTION_PARAMS.creator]: youtuberId,
      [SANCTION_PARAMS.panel]: panel,
      ...(levelId ? { [SANCTION_PARAMS.level]: levelId } : {}),
      ...(replace ? { [SANCTION_PARAMS.replace]: SANCTION_PARAMS.yes } : {}),
    }).toString()}`,
  /**
   * Sanction offenses path
   * @param youtuberId - Creator ID
   * @param panel - Panel key
   * @return - Route path
   */

  sanctionOffenses: (youtuberId: string, panel: string) =>
    `/api/sanctions/infractions?${new URLSearchParams({
      [SANCTION_PARAMS.creator]: youtuberId,
      [SANCTION_PARAMS.panel]: panel,
    })}`,
  /**
   * Sanction offense path
   * @param id - Entity ID
   * @return - Route path
   */

  sanctionOffense: (id: string) => `/api/sanctions/${id}`,
  /**
   * Sanction ladder path
   * @param id - Entity ID
   * @return - Route path
   */

  sanctionLadder: (id: string) => `/api/sanctions/${id}/ladder`,
  // Lives that ask the member
  liveAsks: '/api/live-asks',
  liveAsksMissed: '/api/live-asks/missed',
  /**
   * Who answered what on a live
   * @param eventId - Roll-call event
   * @return - Route path
   */

  liveAskGroups: (eventId: string) => `/api/live-asks/${eventId}`,
} as const
