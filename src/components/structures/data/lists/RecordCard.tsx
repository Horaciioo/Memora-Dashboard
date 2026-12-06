import type { ReactNode } from 'react'

import { RECORD_CARDS } from '@/declarations/ui/variants'

export interface RecordCardProps {
  glyph: ReactNode
  title: string
  meta?: ReactNode[]
  // Status or tallies
  children: ReactNode
}

/**
 * Small box of one record
 * @param {RecordCardProps} props - Basic facts
 * @return {JSX.Element}
 */

export const RecordCard = ({ glyph, title, meta = [], children }: RecordCardProps) => (
  <span className={RECORD_CARDS.card}>
    <span className={RECORD_CARDS.head}>
      {glyph}
      <span className={RECORD_CARDS.title}>{title}</span>
    </span>
    {meta.map((line, index) => (
      <span key={index} className={RECORD_CARDS.meta}>
        {line}
      </span>
    ))}
    <span className={RECORD_CARDS.foot}>{children}</span>
  </span>
)
