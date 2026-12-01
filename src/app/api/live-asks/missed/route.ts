import { createProtectedRoute } from '@/core/lib/http/route'
import { missedRollCalls } from '@/core/services/calendar/attendance'
import type { PendingRollCall } from '@/core/services/calendar/attendance'
import { Permissions } from '@/utils/constants/access/permissions'

export const GET = createProtectedRoute({
  permission: Permissions.CalendarRead,
  descriptor: { summary: 'Roll-calls I forgot to answer', tags: ['calendar'] },
  handler: async ({ session }): Promise<{ missed: PendingRollCall[] }> => ({
    missed: await missedRollCalls(session.id),
  }),
})
