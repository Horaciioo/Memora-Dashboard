import type { JumbleLevel } from '@/declarations/play/jumble/settings'
import type { IconName } from '@/declarations/ui/glyphs/icons'

// Glyph of each Jumble level
export const JUMBLE_LEVEL_ICONS: Record<JumbleLevel, IconName> = {
  easy: 'playStar',
  medium: 'playRounds',
  hard: 'playFlame',
  extreme: 'playCrown',
}
