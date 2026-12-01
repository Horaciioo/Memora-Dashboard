import type { NotificationEntry, NotificationFeed } from '@/types/content/notifications'

/**
 * Notification at feed head
 * @param {NotificationFeed} feed - Feed held
 * @param {NotificationEntry} entry - Notification received
 * @return {NotificationFeed} - Feed with entry first & badge
 */

export const receiveEntry = (
  feed: NotificationFeed,
  entry: NotificationEntry
): NotificationFeed => {
  if (feed.entries.some((row) => row.id === entry.id)) return feed

  return {
    ...feed,
    entries: [entry, ...feed.entries],
    unread: feed.unread + (entry.isRead ? 0 : 1),
  }
}

/**
 * Settle one notification
 * @param {NotificationFeed} feed - Feed held
 * @param {string} id - Notification opened
 * @return {NotificationFeed} - Feed with the entry read
 */

export const settleEntry = (feed: NotificationFeed, id: string): NotificationFeed => {
  const entry = feed.entries.find((row) => row.id === id)
  if (!entry || entry.isRead) return feed

  return {
    ...feed,
    entries: feed.entries.map((row) => (row.id === id ? { ...row, isRead: true } : row)),
    unread: Math.max(0, feed.unread - 1),
  }
}

/**
 * Read notification back unread
 * @param {NotificationFeed} feed - Feed held
 * @param {string} id - Notification identifier
 * @return {NotificationFeed} - Feed with the entry unread
 */

export const unsettleEntry = (feed: NotificationFeed, id: string): NotificationFeed => {
  const entry = feed.entries.find((row) => row.id === id)
  if (!entry || !entry.isRead) return feed

  return {
    ...feed,
    entries: feed.entries.map((row) => (row.id === id ? { ...row, isRead: false } : row)),
    unread: feed.unread + 1,
  }
}

/**
 * Settle every notification
 * @param {NotificationFeed} feed - Feed held
 * @return {NotificationFeed} - Feed with nothing left unread
 */

export const settleAll = (feed: NotificationFeed): NotificationFeed => ({
  ...feed,
  entries: feed.entries.map((row) => ({ ...row, isRead: true })),
  unread: 0,
})

/**
 * Drop one notification
 * @param {NotificationFeed} feed - Feed held
 * @param {string} id - Notification removed
 * @return {NotificationFeed} - Feed without it
 */

export const dropEntry = (feed: NotificationFeed, id: string): NotificationFeed => {
  const entry = feed.entries.find((row) => row.id === id)
  if (!entry) return feed

  return {
    ...feed,
    entries: feed.entries.filter((row) => row.id !== id),
    unread: Math.max(0, feed.unread - (entry.isRead ? 0 : 1)),
  }
}

/**
 * Drop every notification already read
 * @param {NotificationFeed} feed - Feed held
 * @return {NotificationFeed} - Feed with the unread ones only
 */

export const dropRead = (feed: NotificationFeed): NotificationFeed => ({
  ...feed,
  entries: feed.entries.filter((row) => !row.isRead),
})

/**
 * Add older page behind feed
 * @param {NotificationFeed} feed - Feed held
 * @param {NotificationFeed} page - Older page just read
 * @return {NotificationFeed} - Feed extended
 */

export const appendPage = (feed: NotificationFeed, page: NotificationFeed): NotificationFeed => {
  const held = new Set(feed.entries.map((row) => row.id))

  return {
    entries: [...feed.entries, ...page.entries.filter((row) => !held.has(row.id))],
    unread: page.unread,
    hasMore: page.hasMore,
  }
}

/**
 * Fold fresh page into feed
 * @param {NotificationFeed} feed - Feed held
 * @param {NotificationFeed} page - First page just read
 * @return {NotificationFeed} - Newest page on top
 */

export const refreshFeed = (feed: NotificationFeed, page: NotificationFeed): NotificationFeed => {
  const fresh = new Set(page.entries.map((row) => row.id))
  const oldest = page.entries.at(-1)?.createdAt ?? ''
  // Held entries older than page stay
  const kept = feed.entries.filter((row) => !fresh.has(row.id) && row.createdAt < oldest)

  return {
    entries: [...page.entries, ...kept],
    unread: page.unread,
    hasMore: kept.length > 0 ? feed.hasMore : page.hasMore,
  }
}
