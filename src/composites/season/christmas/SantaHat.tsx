import { CHRISTMAS } from '@/declarations/ui/blocks/shell/layout/christmas'

/**
 * Santa hat drawing
 * @param {string} [className] - Placement classes
 * @return {JSX.Element}
 */

export const SantaHat = ({ className = '' }: { className?: string }) => (
  <svg className={`${CHRISTMAS.hat} ${className}`} viewBox="0 0 200 150" aria-hidden="true">
    <path
      className="xmas-felt"
      d="M30 112C42 52 86 14 128 22c32 7 48 34 52 66-14-18-30-24-40-20 10 14 18 30 22 46z"
    />
    <path
      className="xmas-felt-shade"
      d="M128 22c32 7 48 34 52 66-14-18-30-24-40-20-2-22-4-36-12-46z"
    />
    <rect className="xmas-fur" x="16" y="104" width="164" height="32" rx="16" />
    <circle className="xmas-fur xmas-pom" cx="178" cy="94" r="19" />
  </svg>
)
