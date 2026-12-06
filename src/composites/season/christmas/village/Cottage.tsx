import { Window } from '@/composites/season/christmas/village/Window'

/**
 * Timber chalet under snow
 * @param {string} transform - Place on canvas
 * @return {JSX.Element}
 */

export const Cottage = ({ transform }: { transform: string }) => (
  <g transform={transform}>
    <circle className="xmas-smoke" cx="70" cy="2" r="5" />
    <circle className="xmas-smoke" cx="70" cy="2" r="6" />
    <circle className="xmas-smoke" cx="70" cy="2" r="7" />
    <path className="xmas-stone-shade" d="M63 12h14v30H63z" />
    <path className="xmas-white" d="M60 12q4-7 10-5t10 5v3H60z" />
    <path className="xmas-wood" d="M8 46L46 14l38 32v50H8z" />
    <path className="xmas-joint" d="M8 56h76M8 66h76M8 76h76M8 86h76M24 36h44" />
    <path className="xmas-roof" d="M46 4L96 46l-6 8-44-36L2 54l-6-8z" />
    <path
      className="xmas-white"
      d="M46-2Q50-1 56 5L96 39q5 5 1 9-4 2-7-1-3 7-7 1t-8-8L46 12 18 36q-4 8-8 6t-7 6q-6 3-8-3t3-8L36 5q6-7 10-7z"
    />
    <Window x={18} y={58} />
    <Window x={58} y={58} />
    <path className="xmas-wood-dark" d="M38 96V70q8-9 16 0v26z" />
    <circle className="xmas-pane" cx="50" cy="84" r="1.6" />
    <path className="xmas-white" d="M2 96q14-9 30-3 14-5 30 0 18-7 30 3v5H2z" />
  </g>
)
