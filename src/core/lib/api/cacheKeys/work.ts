/**
 * Cache keys of the work feature
 * @type {object}
 */

export const WORK_CACHE_KEYS = {
  // Projects
  /**
   * Projects key
   * @return - Cache key
   */

  projects: () => 'projects',
  /**
   * Project key
   * @param id - Entity ID
   * @return - Cache key
   */

  project: (id: string) => `project:${id}`,
  // Tasks
  /**
   * Tasks key
   * @return - Cache key
   */

  tasks: () => 'tasks',
  /**
   * Task key
   * @param id - Entity ID
   * @return - Cache key
   */

  task: (id: string) => `task:${id}`,
  // Meetings
  /**
   * Meetings key
   * @return - Cache key
   */

  meetings: () => 'meetings',
  /**
   * Meeting key
   * @param id - Entity ID
   * @return - Cache key
   */

  meeting: (id: string) => `meeting:${id}`,
} as const
