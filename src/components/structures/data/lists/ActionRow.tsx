import type { ReactNode } from 'react'
import { ACTION_ROW } from '@/declarations/ui/variants'

export interface ActionRowProps {
  title: string
  description: string
  // Control at row end
  children: ReactNode
}

/**
 * Setting line with words left
 * @param {ActionRowProps} props - Words & action
 * @return {JSX.Element}
 */

export const ActionRow = ({ title, description, children }: ActionRowProps) => (
  <div className={ACTION_ROW.row}>
    <div className={ACTION_ROW.body}>
      <p className={ACTION_ROW.title}>{title}</p>
      <p className={ACTION_ROW.lead}>{description}</p>
    </div>
    <div className={ACTION_ROW.action}>{children}</div>
  </div>
)
