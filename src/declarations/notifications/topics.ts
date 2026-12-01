/**
 * Topics of the notification push
 * @type {{ fresh: string }}
 */

export const NOTIFICATION_TOPICS = {
  // Notification written for one member
  fresh: 'notifications:fresh',
} as const

/**
 * Event names on notification stream
 * @type {{ fresh: string }}
 */

export const NOTIFICATION_STREAM_EVENTS = {
  fresh: 'notification',
} as const
