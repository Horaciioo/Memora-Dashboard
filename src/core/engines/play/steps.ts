import type { EngineStep } from '@/types/games/play/engine'

/**
 * Step with nothing to do
 * @type {EngineStep}
 */

export const IDLE_STEP: EngineStep = { changed: false, finished: false, deadline: null }
