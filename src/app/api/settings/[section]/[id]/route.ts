import { ACTIVITY_COPY } from '@/declarations/activity/copy'
import { conflict, forbidden, invalidInput, notFound } from '@/core/lib/errors'
import { parseFormValues } from '@/core/lib/forms'
import { stripRestricted } from '@/core/lib/forms/restrictions'
import { createProtectedRoute } from '@/core/lib/http/route'
import { referenceResource } from '@/core/services/reference/ReferenceService'
import { eraseYoutuber } from '@/core/services/reference/YoutuberErasure'
import { recordEvent } from '@/core/services/system/activity/ActivityService'
import { REFERENCE_COPY } from '@/declarations/reference/copy'
import {
  isFixedReference,
  isReferenceKey,
  referenceSection,
} from '@/declarations/reference/sections'
import { Permissions } from '@/utils/constants/access/permissions'

/**
 * Read the writable section named by the route
 * @param {Record<string, string>} params - Dynamic segments
 * @return {string} - Collection key
 */

const readSection = (params: Record<string, string>): string => {
  const section = params.section
  if (!isReferenceKey(section)) throw notFound()

  // Fixed in code
  if (isFixedReference(section)) throw forbidden()

  return section
}

export const PATCH = createProtectedRoute({
  permission: Permissions.ReferenceManage,
  descriptor: { summary: 'Edit a reference row', tags: ['reference'] },
  handler: async ({ params, raw, session, access }) => {
    const key = readSection(params)
    const resource = referenceResource(key as never)

    const fields = await resource.fields()
    const parsed = parseFormValues(fields, raw, { fillMissing: true })
    if (!parsed.ok) throw invalidInput(parsed.issues)

    const row = await resource.update(
      params.id,
      stripRestricted(fields, parsed.values, access.isAdmin)
    )

    await recordEvent({
      eventType: 'ReferenceChanged',
      actorId: session.id,
      targetType: key,
      targetId: row.id,
      summary: `${referenceSection(key)?.singular ?? key}, ${row.label}`,
    })

    return row
  },
})

export const DELETE = createProtectedRoute({
  permission: Permissions.ReferenceManage,
  descriptor: { summary: 'Drop a reference row', tags: ['reference'] },
  handler: async ({ params, session, access }) => {
    const key = readSection(params)

    // A creator goes with everything of theirs, and only an Admin may do it
    if (key === 'youtubeurs') {
      if (!access.isAdmin) throw forbidden()
      const report = await eraseYoutuber(params.id)

      await recordEvent({
        eventType: 'ReferenceChanged',
        actorId: session.id,
        targetType: key,
        targetId: params.id,
        summary: ACTIVITY_COPY.referenceDropped
          .replace('{section}', referenceSection(key)?.singular ?? key)
          .replace('{lives}', String(report.lives)),
      })

      return { id: params.id }
    }

    const resource = referenceResource(key as never)

    // A row still pointed at by records is never dropped
    const rows = await resource.list()
    const row = rows.find((entry) => entry.id === params.id)
    if (!row) throw notFound()
    if (row.usage > 0) throw conflict(REFERENCE_COPY.inUse)

    await resource.remove(params.id)

    await recordEvent({
      eventType: 'ReferenceChanged',
      actorId: session.id,
      targetType: key,
      targetId: params.id,
      summary: `${referenceSection(key)?.singular ?? key}, ${row.label}`,
    })

    return { id: params.id }
  },
})
