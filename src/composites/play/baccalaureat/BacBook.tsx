import type { ReactNode } from 'react'

export interface BacBookProps {
  // Line on the cover
  title?: ReactNode
  // Line or button on the cover
  foot?: ReactNode
  left: ReactNode
  right: ReactNode
}

/**
 * Open book two pages
 * @param {BacBookProps} props - Cover lines & pages
 * @return {JSX.Element}
 */

export const BacBook = ({ title, foot, left, right }: BacBookProps) => (
  <div className="bac-book">
    <div className="bac-book-title">{title}</div>
    <div className="bac-pages">
      <section className="bac-page bac-page-left">{left}</section>
      <section className="bac-page bac-page-right">{right}</section>
    </div>
    <div className="bac-book-foot">{foot}</div>
  </div>
)
