import { createLinkStartRoute } from '@/core/lib/platforms/linkRoutes'
import { LivePlatforms } from '@/utils/constants/live/lives'

export const GET = createLinkStartRoute(LivePlatforms.YouTube)
