import { createRegistry } from '@/core/lib/registry'
import { FILE_SETTINGS } from '@/declarations/configurations/settings'
import { Permissions } from '@/utils/constants/access/permissions'
import type { PermissionName } from '@/utils/constants/access/permissions'

/**
 * Whether stored bytes are reachable without a session
 * @type {Record<string, string>}
 */

export const MEDIA_VISIBILITIES = {
  Public: 'public',
  Private: 'private',
} as const

export type MediaVisibility = (typeof MEDIA_VISIBILITIES)[keyof typeof MEDIA_VISIBILITIES]

/**
 * Response headers shared by every media route
 * @type {{ publicCacheControl: string, privateCacheControl: string, contentTypeOptions: string }}
 */

export const MEDIA_HEADERS = {
  publicCacheControl: 'public, max-age=31536000, immutable',
  privateCacheControl: 'private, max-age=0, must-revalidate',
  contentTypeOptions: 'nosniff',
}

/**
 * WebP quality of a compressed picture
 * @type {number}
 */

export const IMAGE_QUALITY = 82

/**
 * Storage bucket metadata
 * @typedef {Object} StorageBucketOption
 * @property {string} label - Display name
 * @property {boolean} unique - One object per key
 * @property {MediaVisibility} visibility - Reachable without a session
 * @property {number} maxBytes - Upload ceiling
 * @property {number} [maxEdge] - Longest side kept when a picture is compressed
 * @property {PermissionName} [readPermission] - Permission needed when private
 * @property {PermissionName} [writePermission] - Permission needed to upload
 * @property {boolean} [ownRoute] - Served by its own guarded route only
 */

interface StorageBucketOption {
  label: string
  unique: boolean
  visibility: MediaVisibility
  maxBytes: number
  maxEdge?: number
  readPermission?: PermissionName
  writePermission?: PermissionName
  ownRoute?: boolean
}

/**
 * Storage buckets
 * @type {Record<string, StorageBucketOption>}
 */

const STORAGE_BUCKET_MAP = {
  files: {
    label: 'Files',
    unique: false,
    visibility: MEDIA_VISIBILITIES.Private,
    maxBytes: FILE_SETTINGS.maxBytes,
    readPermission: Permissions.MemberRead,
    writePermission: Permissions.ReferenceManage,
  },
  avatars: {
    label: 'Avatars',
    unique: false,
    visibility: MEDIA_VISIBILITIES.Public,
    maxBytes: FILE_SETTINGS.maxBytes,
    maxEdge: 640,
  },
  banners: {
    label: 'Banners',
    unique: false,
    visibility: MEDIA_VISIBILITIES.Public,
    maxBytes: FILE_SETTINGS.maxBytes,
    maxEdge: 1920,
  },
  pages: {
    label: 'Pages',
    unique: false,
    visibility: MEDIA_VISIBILITIES.Private,
    maxBytes: FILE_SETTINGS.maxBytes,
    maxEdge: 2400,
    ownRoute: true,
  },
  logos: {
    label: 'Logos',
    unique: false,
    visibility: MEDIA_VISIBILITIES.Public,
    maxBytes: FILE_SETTINGS.maxBytes,
    maxEdge: 320,
  },
} satisfies Record<string, StorageBucketOption>

export const STORAGE_BUCKETS = createRegistry<keyof typeof STORAGE_BUCKET_MAP, StorageBucketOption>(
  STORAGE_BUCKET_MAP
)
