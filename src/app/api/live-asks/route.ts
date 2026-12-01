import { createProtectedRoute } from '@/core/lib/http/route'
import { myLiveAsks } from '@/core/services/lives/LiveAskService'
import type { LiveAsksPayload } from '@/types/live/liveAsks'

export const GET = createProtectedRoute({
  descriptor: { summary: 'Lives that ask me', tags: ['lives'] },
  handler: async ({ session }): Promise<LiveAsksPayload> => ({
    asks: await myLiveAsks(session.id),
  }),
})
