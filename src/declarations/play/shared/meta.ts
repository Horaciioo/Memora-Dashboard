import type { MaturityName } from '@/declarations/maturity/registries'

/**
 * Identity of one game
 * @typedef {Object} PlayGameMeta
 * @property {string} label - Display name
 * @property {string} slug - URL segment
 * @property {string} tagline - Card pitch
 * @property {string} tone - Colour token
 * @property {string} logo - Logo glyph key
 * @property {string} backdrop - Background motif
 * @property {string | null} ground - Hub page ground
 * @property {number} minPlayers - Seat floor
 * @property {number} maxPlayers - Seat ceiling
 * @property {boolean} playable - Engine shipped
 * @property {MaturityName} maturity - Lifecycle stage
 * @property {boolean} [soloBots] - Solo table filled with bots
 */

export interface PlayGameMeta {
  label: string
  slug: string
  tagline: string
  tone: string
  logo: string
  backdrop: string
  ground: string | null
  minPlayers: number
  maxPlayers: number
  playable: boolean
  maturity: MaturityName
  soloBots?: boolean
}
