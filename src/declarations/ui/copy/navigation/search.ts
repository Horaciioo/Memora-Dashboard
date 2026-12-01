/**
 * Search result group labels
 * @type {Record<string, string>}
 */

export const SEARCH_GROUPS = {
  members: 'Modérateurs',
  projects: 'Projets',
  tasks: 'Tâches',
  meetings: 'Réunions',
  teams: 'Équipes',
  pages: 'Pages privées',
} as const

export type SearchGroup = keyof typeof SEARCH_GROUPS
