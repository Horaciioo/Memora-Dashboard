import { createProtectedRoute } from '@/core/lib/http/route'
import { createDirective, listDirectives } from '@/core/services/lives/directives/DirectiveService'
import { Permissions } from '@/utils/constants/access/permissions'

export const GET = createProtectedRoute({
  permission: Permissions.LiveRead,
  descriptor: { summary: 'List the directives of a live', tags: ['lives'] },
  handler: async ({ params, session }) => listDirectives(params.id, session),
})

export const POST = createProtectedRoute({
  permission: Permissions.LiveRead,
  descriptor: { summary: 'Give a directive to the live team', tags: ['lives'] },
  handler: async ({ params, raw, session }) =>
    createDirective({ liveId: params.id, session, body: raw.body }),
})
