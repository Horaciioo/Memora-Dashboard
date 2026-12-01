'use client'

import { useGlideHighlight } from '@/core/hooks/interaction/layout/useGlideHighlight'

/**
 * Gliding highlight
 * @return {JSX.Element}
 */

export const GlidingHighlight = () => {
  const highlightRef = useGlideHighlight()

  return <span ref={highlightRef} aria-hidden="true" className="glide-highlight" />
}
