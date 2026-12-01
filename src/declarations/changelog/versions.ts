import { APP_VERSION } from '@/declarations/app'
import type { ChangelogRelease } from '@/declarations/changelog/releases'
import { ROUTES } from '@/declarations/navigation'
import { baseVersion, parseVersion } from '@/utils/format/domains/version'

/**
 * Version marked as read
 * @param {ChangelogRelease} release - Note
 * @return {string} - Read key
 */

export const releaseSeenKey = (release: ChangelogRelease): string => {
  const shown = parseVersion(APP_VERSION)

  return shown && baseVersion(shown) === release.version ? APP_VERSION : release.version
}

/**
 * Read mark covers note version
 * @param {string | null} seen - Stored read mark
 * @param {ChangelogRelease} release - Note
 * @return {boolean} - Version already met
 */

export const isVersionSeen = (seen: string | null, release: ChangelogRelease): boolean => {
  const parts = seen ? parseVersion(seen) : null

  return parts !== null && baseVersion(parts) === release.version
}

/**
 * Address of one note
 * @param {string} version - Note version
 * @return {string} - Page address
 */

export const changelogPath = (version: string): string =>
  `${ROUTES.changelog}?version=${encodeURIComponent(version)}`
