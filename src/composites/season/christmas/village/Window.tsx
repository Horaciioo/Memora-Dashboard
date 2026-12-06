/**
 * Lit window with its glow
 * @param {number} x - Left edge
 * @param {number} y - Top edge
 * @return {JSX.Element}
 */

export const Window = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle className="xmas-halo" cx="8" cy="9" r="22" />
    <path className="xmas-wood-dark" d="M-2-2h20v22h-20z" />
    <path className="xmas-pane" d="M0 0h16v18H0z" />
    <path className="xmas-pane-core" d="M2 10h5v6H2zM9 10h5v6H9z" />
    <path className="xmas-wood-dark" d="M7 0h2v18H7zM0 8h16v2H0z" />
    <path className="xmas-white" d="M-4 20q4-4 9-2t8 0q6-2 11 2v3h-28z" />
  </g>
)
