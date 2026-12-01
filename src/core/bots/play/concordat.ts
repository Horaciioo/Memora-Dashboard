import 'server-only'

import type { PlayBotStrategy } from '@/types/games/play/bots'

/**
 * Concordat bot
 * @type {PlayBotStrategy}
 */

export const CONCORDAT_BOT: PlayBotStrategy = { decide: async () => null }
