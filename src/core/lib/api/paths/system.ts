import { PUSH_JOURNAL_CURSOR } from '@/declarations/pwa/push'

/**
 * API paths of the system feature
 * @type {object}
 */

export const SYSTEM_ROUTES = {
  /**
   * Retry job path
   * @param name - Queue name
   * @return - Route path
   */

  retryJob: (name: string) => `/api/system/queues/${name}`,
  journalStream: '/api/logs/stream',
  /**
   * Journal export path
   * @param query - Query options
   * @return - Route path
   */

  journalExport: (query: string) => `/api/logs?${query}`,
  health: '/api/health',
  // Creator settings
  /**
   * Creator teams path
   * @param id - Entity ID
   * @return - Route path
   */

  creatorTeams: (id: string) => `/api/settings/creators/${id}/teams`,
  /**
   * Whitelist path
   */

  whitelist: '/api/settings/whitelist',
  /**
   * Creator leads path
   * @param id - Entity ID
   * @return - Route path
   */

  creatorLeads: (id: string) => `/api/settings/creators/${id}/leads`,
  /**
   * Creator design path
   * @param id - Entity ID
   * @return - Route path
   */

  creatorDesign: (id: string) => `/api/settings/creators/${id}/design`,
  /**
   * Creator channels path
   * @param id - Entity ID
   * @return - Route path
   */

  creatorChannels: (id: string) => `/api/settings/creators/${id}/channel`,
  /**
   * Reference path
   * @param section - Section key
   * @return - Route path
   */

  reference: (section: string) => `/api/settings/${section}`,
  /**
   * Reference item path
   * @param section - Section key
   * @param id - Entity ID
   * @return - Route path
   */

  referenceItem: (section: string, id: string) => `/api/settings/${section}/${id}`,
  /**
   * Reference order path
   * @param section - Section key
   * @return - Route path
   */

  referenceOrder: (section: string) => `/api/settings/${section}/order`,
  realtimeTicket: '/api/realtime/ticket',
  /**
   * Push journal path
   * @param [after] - After cursor
   * @return - Route path
   */

  pushJournal: (after?: string) =>
    after ? `/api/system/push?${PUSH_JOURNAL_CURSOR}=${after}` : '/api/system/push',
  /**
   * Push sample path
   * @param kind - Entity kind
   * @return - Route path
   */

  pushSample: (kind: string) => `/api/system/push/${kind}`,
  /**
   * Mail sample path
   * @param kind - Entity kind
   * @return - Route path
   */

  mailSample: (kind: string) => `/api/system/mail/${kind}`,
  // Access and features
  features: '/api/features',
  // Dashboard and search
  board: '/api/dashboard',
  search: '/api/search',
} as const
