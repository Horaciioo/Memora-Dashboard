import { OS_GLYPHS } from '@/declarations/pwa/guides/glyphs'
import type { OsGlyph } from '@/declarations/pwa/guides/glyphs'

/**
 * System icon as device draws
 * @param {OsGlyph} glyph - Icon drawn
 * @return {JSX.Element}
 */

export const OsIcon = ({ glyph }: { glyph: OsGlyph }) => (
  <svg className="os-icon" viewBox="0 0 24 24">
    <path d={OS_GLYPHS[glyph]} />
  </svg>
)
