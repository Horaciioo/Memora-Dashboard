'use client'

import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

export interface FloatingLayerProps {
  children: ReactNode
}

/**
 * Lifts a floating panel to body
 * @param {ReactNode} children - Scrim & panel
 * @return {JSX.Element | null}
 */

export const FloatingLayer = ({ children }: FloatingLayerProps) =>
  typeof document === 'undefined'
    ? null
    : createPortal(
        <div data-floating-layer className="contents">
          {children}
        </div>,
        document.body
      )
