import { OsIcon } from '@/composites/pwa/join/guide/shared/OsIcon'
import type { OsGlyph } from '@/declarations/pwa/guides/glyphs'
import { cn } from '@/utils/classnames'

export interface ActionRowProps {
  label: string
  glyph: OsGlyph
  isTarget?: boolean
}

/**
 * Share sheet action line
 * @param {ActionRowProps} props - Words & icon
 * @return {JSX.Element}
 */

export const ActionRow = ({ label, glyph, isTarget }: ActionRowProps) => (
  <span className={cn('ios-row ios-action', isTarget && 'os-tap')}>
    {label}
    <OsIcon glyph={glyph} />
  </span>
)
