import 'server-only'

import { decryptField, encryptField } from '@/core/lib/crypto'
import { prisma } from '@/core/lib/db'
import { forbidden, invalidInput } from '@/core/lib/errors'
import { publishLive } from '@/core/lib/lives/chat/bus'
import { resolvePermissions } from '@/core/services/auth/PermissionsService'
import { canUseTeamChat } from '@/core/services/lives/team/TeamChatService'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'
import { DIRECTIVE_EVENTS } from '@/declarations/lives/directives'
import { LIVE_TOPICS } from '@/declarations/lives/topics'
import { FORM_COPY } from '@/declarations/ui/copy/forms/form'
import type { LiveDirective } from '@/types/live/directives'
import type { SessionUser } from '@/types/people/auth'
import { Permissions } from '@/utils/constants/access/permissions'

// Row shaped for the browser
const toDirective = (row: { id: string; body: string; createdAt: Date }): LiveDirective => ({
  id: row.id,
  body: decryptField(row.body) ?? '',
  createdAt: row.createdAt.toISOString(),
})

/**
 * Directives of a live
 * @param {string} liveId - Live
 * @param {SessionUser} session - Reader
 * @return {Promise<LiveDirective[]>} - Oldest first
 */

export const listDirectives = async (
  liveId: string,
  session: SessionUser
): Promise<LiveDirective[]> => {
  if (!(await canUseTeamChat(liveId, session))) throw forbidden()

  const rows = await prisma.liveDirective.findMany({
    where: { liveId },
    select: { id: true, body: true, createdAt: true },
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    take: LIVE_SETTINGS.directivesMax,
  })

  return rows.map(toDirective).reverse()
}

/**
 * Give a directive to the team
 * @param {Object} input - Directive
 * @param {string} input.liveId - Live
 * @param {SessionUser} input.session - Author
 * @param {unknown} input.body - Text
 * @return {Promise<LiveDirective>} - Stored directive
 */

export const createDirective = async (input: {
  liveId: string
  session: SessionUser
  body: unknown
}): Promise<LiveDirective> => {
  const { liveId, session } = input
  const allowed = resolvePermissions(session).can(Permissions.LiveAnnounce)
  if (!allowed || !(await canUseTeamChat(liveId, session))) throw forbidden()

  const body = typeof input.body === 'string' ? input.body.trim() : ''
  if (!body || body.length > LIVE_SETTINGS.directiveMaxLength) {
    throw invalidInput([{ field: 'body', message: FORM_COPY.required }])
  }

  const row = await prisma.liveDirective.create({
    data: { liveId, authorId: session.id, body: encryptField(body) ?? '' },
    select: { id: true, body: true, createdAt: true },
  })
  const directive = toDirective(row)
  await publishLive(LIVE_TOPICS.team(liveId), { type: DIRECTIVE_EVENTS.directive, directive })

  return directive
}
