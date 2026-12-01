/**
 * API paths of the work feature
 * @type {object}
 */

export const WORK_ROUTES = {
  /**
   * Note path
   * @param id - Entity ID
   * @return - Route path
   */

  note: (id: string) => `/api/notes/${id}`,
  // Projects
  projects: '/api/projects',
  /**
   * Project path
   * @param id - Entity ID
   * @return - Route path
   */

  project: (id: string) => `/api/projects/${id}`,
  /**
   * Project communications path
   * @param id - Entity ID
   * @return - Route path
   */

  projectCommunications: (id: string) => `/api/projects/${id}/communications`,
  // Announcements
  announcements: '/api/announcements',
  /**
   * Announcement path
   * @param id - Entity ID
   * @return - Route path
   */

  announcement: (id: string) => `/api/announcements/${id}`,
  /**
   * Announcement status path
   * @param id - Entity ID
   * @return - Route path
   */

  announcementStatus: (id: string) => `/api/announcements/${id}/status`,
  /**
   * Communication path
   * @param id - Entity ID
   * @return - Route path
   */

  communication: (id: string) => `/api/communications/${id}`,
  // Tasks
  tasks: '/api/tasks',
  /**
   * Task path
   * @param id - Entity ID
   * @return - Route path
   */

  task: (id: string) => `/api/tasks/${id}`,
  taskSearch: '/api/tasks/search',
  /**
   * Task file path
   * @param id - Entity ID
   * @return - Route path
   */

  taskFile: (id: string) => `/api/tasks/${id}/fields`,
  /**
   * Task done path
   * @param id - Entity ID
   * @return - Route path
   */

  taskDone: (id: string) => `/api/tasks/${id}/done`,
  // Meetings
  meetings: '/api/meetings',
  /**
   * Meeting path
   * @param id - Entity ID
   * @return - Route path
   */

  meeting: (id: string) => `/api/meetings/${id}`,
  /**
   * Meeting attendees path
   * @param id - Entity ID
   * @return - Route path
   */

  meetingAttendees: (id: string) => `/api/meetings/${id}/participants`,
  /**
   * Meeting topics path
   * @param id - Entity ID
   * @return - Route path
   */

  meetingTopics: (id: string) => `/api/meetings/${id}/topics`,
  /**
   * Meeting topic path
   * @param id - Entity ID
   * @return - Route path
   */

  meetingTopic: (id: string) => `/api/topics/${id}`,
  /**
   * Work comments path
   * @param kind - Entity kind
   * @param id - Entity ID
   * @return - Route path
   */

  workComments: (kind: string, id: string) => `/api/work-comments/${kind}/${id}`,
  /**
   * Work comment path
   * @param kind - Entity kind
   * @param id - Entity ID
   * @param commentId - Comment ID
   * @return - Route path
   */

  workComment: (kind: string, id: string, commentId: string) =>
    `/api/work-comments/${kind}/${id}/${commentId}`,
  /**
   * Comment unread path
   * @param id - Entity ID
   * @return - Route path
   */

  commentUnread: (id: string) => `/api/unread-comments/${id}`,
} as const
