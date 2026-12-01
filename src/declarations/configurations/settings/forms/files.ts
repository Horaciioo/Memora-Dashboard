import files from '@/configurations/system/files.json'
import { readInteger, readStringList } from '@/declarations/configurations/readers'

/**
 * Upload bounds of the file field
 * @type {{ maxBytes: number, bodyMaxBytes: number, allowedTypes: string[] }}
 */

export const FILE_SETTINGS = {
  maxBytes: readInteger(files.maxBytes, {
    path: 'system/files.maxBytes',
    fallback: 2_097_152,
    min: 1,
  }),
  bodyMaxBytes: readInteger(files.bodyMaxBytes, {
    path: 'system/files.bodyMaxBytes',
    fallback: 4_194_304,
    min: 1,
  }),
  allowedTypes: readStringList(files.allowedTypes, {
    path: 'system/files.allowedTypes',
    fallback: ['image/png', 'image/jpeg', 'image/webp'],
  }),
}
