const GRADIENTS = [
  { id: 'xmas-snow-fill', from: 'xmas-snow-light', to: 'xmas-snow-dim' },
  { id: 'xmas-pine-fill', from: 'xmas-pine-light', to: 'xmas-pine-dim' },
]

/**
 * Shared village gradients
 * @return {JSX.Element}
 */

export const VillageDefs = () => (
  <defs>
    {GRADIENTS.map(({ id, from, to }) => (
      <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.35" className={from} />
        <stop offset="1" className={to} />
      </linearGradient>
    ))}
    <radialGradient id="xmas-halo-fill">
      <stop offset="0" className="xmas-halo-core" />
      <stop offset="1" className="xmas-halo-edge" />
    </radialGradient>
  </defs>
)
