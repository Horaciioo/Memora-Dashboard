import type { ReactNode } from 'react'

import { TICKET_STYLES } from '@/declarations/ui/variants'

export interface TicketProps {
  // Cover with its own gesture
  children: ReactNode
}

/**
 * Cover over a paper stack
 * @param {ReactNode} children - Clickable cover
 * @return {JSX.Element}
 */

export const Ticket = ({ children }: TicketProps) => (
  <div className={TICKET_STYLES.book}>
    <span className={`${TICKET_STYLES.sheet} ${TICKET_STYLES.sheetFar}`} aria-hidden="true" />
    <span className={`${TICKET_STYLES.sheet} ${TICKET_STYLES.sheetNear}`} aria-hidden="true" />
    {children}
  </div>
)
