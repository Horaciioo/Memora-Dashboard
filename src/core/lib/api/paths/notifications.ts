import { WORKER_SUBSCRIPTION_PATH } from '@/declarations/pwa/worker'

/**
 * API paths of the notifications feature
 * @type {object}
 */

export const NOTIFICATIONS_ROUTES = {
  // Notifications
  /**
   * Notifications path
   * @param [size] - Page size
   * @param [after] - After cursor
   * @return - Route path
   */

  notifications: (size?: number, after?: string) =>
    size
      ? `/api/notifications?taille=${size}${after ? `&apres=${after}` : ''}`
      : '/api/notifications',
  notificationsStream: '/api/notifications/stream',
  /**
   * Notification path
   * @param id - Entity ID
   * @return - Route path
   */

  notification: (id: string) => `/api/notifications/${id}`,
  /**
   * Notification unread path
   * @param id - Entity ID
   * @return - Route path
   */

  notificationUnread: (id: string) => `/api/notifications/${id}/unread`,
  // Push and mail
  push: '/api/push',
  /**
   * Push device path
   * @param id - Entity ID
   * @return - Route path
   */

  pushDevice: (id: string) => `/api/push/devices/${id}`,
  // Push and mail
  pushSubscription: WORKER_SUBSCRIPTION_PATH,
  pushTrial: '/api/push/trial',
  mentionsRead: '/api/mentions/read',
} as const
