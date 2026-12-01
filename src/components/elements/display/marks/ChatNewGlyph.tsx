import type { SVGProps } from 'react'

/**
 * Chat bubble with a plus
 * @param {SVGProps<SVGSVGElement>} props - Svg attributes
 * @return {JSX.Element}
 */

export const ChatNewGlyph = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.5-1.2A9 9 0 1 0 12 3Z" />
    <path d="M12 8.5v7M8.5 12h7" />
  </svg>
)
