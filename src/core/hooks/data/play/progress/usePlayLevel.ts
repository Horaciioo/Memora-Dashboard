'use client'

import { usePlayProfile } from '@/core/hooks/data/play/progress/usePlayProfile'

/**
 * Signed-in member Play level
 * @return {number | null} - Level
 */

export const usePlayLevel = (): number | null => usePlayProfile()?.global.level.level ?? null
