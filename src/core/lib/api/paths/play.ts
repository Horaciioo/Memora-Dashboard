/**
 * API paths of the play feature
 * @type {object}
 */

export const PLAY_ROUTES = {
  // Play profile
  playProfile: '/api/play/profile',
  playActivities: '/api/play/activities',
  playLevels: '/api/play/levels',
  playPins: '/api/play/profile/pins',
  /**
   * Play card path
   * @param id - Entity ID
   * @return - Route path
   */

  playCard: (id: string) => `/api/play/players/${id}/card`,
  playFriends: '/api/play/friends',
  /**
   * Play friend path
   * @param id - Entity ID
   * @return - Route path
   */

  playFriend: (id: string) => `/api/play/friends/${id}`,
  /**
   * Play friend answer path
   * @param id - Entity ID
   * @return - Route path
   */

  playFriendAnswer: (id: string) => `/api/play/friends/requests/${id}`,
  /**
   * Play friend search path
   * @param term - Search term
   * @return - Route path
   */

  playFriendSearch: (term: string) => `/api/play/friends/search?q=${encodeURIComponent(term)}`,
  // Play sessions
  playSessions: '/api/play/sessions',
  /**
   * Play session path
   * @param id - Entity ID
   * @return - Route path
   */

  playSession: (id: string) => `/api/play/sessions/${id}`,
  playJoinCode: '/api/play/join-code',
  /**
   * Play visibility path
   * @param id - Entity ID
   * @return - Route path
   */

  playVisibility: (id: string) => `/api/play/sessions/${id}/visibility`,
  /**
   * Play join path
   * @param id - Entity ID
   * @return - Route path
   */

  playJoin: (id: string) => `/api/play/sessions/${id}/join`,
  /**
   * Play leave path
   * @param id - Entity ID
   * @return - Route path
   */

  playLeave: (id: string) => `/api/play/sessions/${id}/leave`,
  /**
   * Play start path
   * @param id - Entity ID
   * @return - Route path
   */

  playStart: (id: string) => `/api/play/sessions/${id}/start`,
  /**
   * Play vote path
   * @param id - Entity ID
   * @return - Route path
   */

  playVote: (id: string) => `/api/play/sessions/${id}/vote`,
  /**
   * Play cancel path
   * @param id - Entity ID
   * @return - Route path
   */

  playCancel: (id: string) => `/api/play/sessions/${id}/cancel`,
  /**
   * Play end path
   * @param id - Entity ID
   * @return - Route path
   */

  playEnd: (id: string) => `/api/play/sessions/${id}/end`,
  /**
   * Play rematch path
   * @param id - Entity ID
   * @return - Route path
   */

  playRematch: (id: string) => `/api/play/sessions/${id}/rematch`,
  /**
   * Play act path
   * @param id - Entity ID
   * @return - Route path
   */

  playAct: (id: string) => `/api/play/sessions/${id}/actions`,
  /**
   * Play kick path
   * @param id - Entity ID
   * @return - Route path
   */

  playKick: (id: string) => `/api/play/sessions/${id}/kick`,
  /**
   * Play bots path
   * @param id - Entity ID
   * @return - Route path
   */

  playBots: (id: string) => `/api/play/sessions/${id}/bots`,
  /**
   * Play ready path
   * @param id - Entity ID
   * @return - Route path
   */

  playReady: (id: string) => `/api/play/sessions/${id}/ready`,
  /**
   * Play seat role path
   * @param id - Entity ID
   * @return - Route path
   */

  playSeatRole: (id: string) => `/api/play/sessions/${id}/seat`,
  /**
   * Play messages path
   * @param id - Entity ID
   * @return - Route path
   */

  playMessages: (id: string) => `/api/play/sessions/${id}/messages`,
  /**
   * Play invite path
   * @param id - Entity ID
   * @return - Route path
   */

  playInvite: (id: string) => `/api/play/sessions/${id}/invite`,
  /**
   * Play invite answer path
   * @param id - Entity ID
   * @return - Route path
   */

  playInviteAnswer: (id: string) => `/api/play/invitations/${id}`,
  // Play notices
  playNotices: '/api/play/notices',
  /**
   * Play notice close path
   * @param id - Entity ID
   * @return - Route path
   */

  playNoticeClose: (id: string) => `/api/play/notices/${id}`,
  // Play groups
  playGroup: '/api/play/group',
  /**
   * Play group of path
   * @param groupId - Group ID
   * @return - Route path
   */

  playGroupOf: (groupId: string) => `/api/play/group/${groupId}`,
  /**
   * Play group host path
   * @param groupId - Group ID
   * @return - Route path
   */

  playGroupHost: (groupId: string) => `/api/play/group/${groupId}/host`,
  /**
   * Play group members path
   * @param groupId - Group ID
   * @return - Route path
   */

  playGroupMembers: (groupId: string) => `/api/play/group/${groupId}/members`,
  /**
   * Play group member path
   * @param groupId - Group ID
   * @param id - Entity ID
   * @return - Route path
   */

  playGroupMember: (groupId: string, id: string) => `/api/play/group/${groupId}/members/${id}`,
  /**
   * Play group invitation path
   * @param id - Entity ID
   * @return - Route path
   */

  playGroupInvitation: (id: string) => `/api/play/group/invitations/${id}`,
  /**
   * Play group proposals path
   * @param groupId - Group ID
   * @return - Route path
   */

  playGroupProposals: (groupId: string) => `/api/play/group/${groupId}/proposals`,
  /**
   * Play group proposal path
   * @param groupId - Group ID
   * @param id - Entity ID
   * @return - Route path
   */

  playGroupProposal: (groupId: string, id: string) => `/api/play/group/${groupId}/proposals/${id}`,
  /**
   * Play group quests path
   * @param groupId - Group ID
   * @return - Route path
   */

  playGroupQuests: (groupId: string) => `/api/play/group/${groupId}/quests`,
  /**
   * Play group launch path
   * @param groupId - Group ID
   * @return - Route path
   */

  playGroupLaunch: (groupId: string) => `/api/play/group/${groupId}/launch`,
  /**
   * Play group messages path
   * @param groupId - Group ID
   * @return - Route path
   */

  playGroupMessages: (groupId: string) => `/api/play/group/${groupId}/messages`,
  // Play players
  /**
   * Play follow path
   * @param id - Entity ID
   * @return - Route path
   */

  playFollow: (id: string) => `/api/play/sessions/${id}/follow`,
  /**
   * Play member path
   * @param id - Entity ID
   * @return - Route path
   */

  playMember: (id: string) => `/api/play/players/${id}`,
  /**
   * Play member xp path
   * @param id - Entity ID
   * @return - Route path
   */

  playMemberXp: (id: string) => `/api/play/players/${id}/xp`,
  // Play admin
  playAdminXp: '/api/play/admin/xp',
  playAdminReset: '/api/play/admin/reset',
  playAdminLogs: '/api/play/admin/logs',
  playAdminConfig: '/api/play/admin/config',
  playAdminGames: '/api/play/admin/games',
  /**
   * Play member level path
   * @param id - Entity ID
   * @return - Route path
   */

  playMemberLevel: (id: string) => `/api/play/players/${id}/level`,
  /**
   * Play member reset path
   * @param id - Entity ID
   * @return - Route path
   */

  playMemberReset: (id: string) => `/api/play/players/${id}/reset`,
  /**
   * Play member remove path
   * @param id - Entity ID
   * @return - Route path
   */

  playMemberRemove: (id: string) => `/api/play/players/${id}/remove`,
  /**
   * Play member stats path
   * @param id - Entity ID
   * @return - Route path
   */

  playMemberStats: (id: string) => `/api/play/players/${id}/stats`,
  /**
   * Play member ban path
   * @param id - Entity ID
   * @return - Route path
   */

  playMemberBan: (id: string) => `/api/play/players/${id}/ban`,
  /**
   * Play member unban path
   * @param id - Entity ID
   * @return - Route path
   */

  playMemberUnban: (id: string) => `/api/play/players/${id}/unban`,
} as const
