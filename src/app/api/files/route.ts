import { forbidden, invalidInput } from '@/core/lib/errors'
import { createProtectedRoute } from '@/core/lib/http/route'
import { storeFile } from '@/core/services/system/files/FileService'
import { FILE_COPY } from '@/declarations/ui/copy'
import { STORAGE_BUCKETS } from '@/declarations/system/infrastructure/storage'
import type { StorageBucket } from '@/types/system/storage'

export const POST = createProtectedRoute({
  status: 201,
  rateLimit: 'upload',
  descriptor: { summary: 'Store an uploaded file', tags: ['files'] },
  handler: async ({ raw, access }) => {
    const file = raw.file
    if (!(file instanceof File)) throw invalidInput([], FILE_COPY.missing)

    const bucket = typeof raw.bucket === 'string' ? raw.bucket : ''
    if (!STORAGE_BUCKETS.has(bucket)) throw invalidInput([], FILE_COPY.unknownBucket)

    // A bucket may demand a permission on top of a session
    const { writePermission, ownRoute } = STORAGE_BUCKETS.get(bucket)
    if (ownRoute || (writePermission && !access.can(writePermission))) throw forbidden()

    return storeFile(bucket as StorageBucket, file)
  },
})
