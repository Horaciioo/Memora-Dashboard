import { createProtectedRoute } from '@/core/lib/http/route'
import { readHistory } from '@/core/services/recruitment/candidates/HistoryService'
import { Permissions } from '@/utils/constants/access/permissions'

export const GET = createProtectedRoute({
  permission: Permissions.RecruitmentManage,
  descriptor: {
    summary: 'Read the candidates of every session, session by session',
    tags: ['recruitment'],
  },
  handler: async ({ query, scope }) =>
    readHistory(await scope(), {
      search: query.get('q') ?? '',
      bannedOnly: query.get('banned') === '1',
      outcomeId: query.get('outcome') ?? '',
      recruiterId: query.get('recruiter') ?? '',
      status: query.get('status') ?? '',
      page: Math.max(Number(query.get('page')) || 0, 0),
    }),
})
