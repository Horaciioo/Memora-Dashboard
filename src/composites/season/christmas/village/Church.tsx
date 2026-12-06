import { Window } from '@/composites/season/christmas/village/Window'

/**
 * Village church & spire
 * @param {string} transform - Place on canvas
 * @return {JSX.Element}
 */

export const Church = ({ transform }: { transform: string }) => (
  <g transform={transform}>
    <path className="xmas-stone" d="M52 92l34-22 32 22v66H52z" />
    <path className="xmas-roof" d="M86 62l40 30-5 7-35-26-30 22-5-7z" />
    <path
      className="xmas-white"
      d="M86 56L126 86q5 5 1 8t-8-1q-4 6-8-2L86 70 62 87q-3 7-8 4t-6-1q-2-5 3-8z"
    />
    <path className="xmas-stone" d="M20 66h36v92H20z" />
    <path className="xmas-stone-shade" d="M46 66h10v92H46z" />
    <path className="xmas-roof" d="M38 6l24 62H14z" />
    <path
      className="xmas-white"
      d="M38 4l11 29q-5-3-7 3-4-6-8-1-3-4-7-1zM12 68q8-8 18-4t16-1q10-2 18 5v3H12z"
    />
    <path className="xmas-pane" d="M37-12h2v7h5v2h-5v9h-2v-9h-5v-2h5z" />
    <circle className="xmas-halo" cx="38" cy="88" r="22" />
    <circle className="xmas-pane-core" cx="38" cy="88" r="9" />
    <path className="xmas-joint" d="M38 82v6l5 3" />
    <path className="xmas-wood-dark" d="M28 158v-24q10-14 20 0v24z" />
    <Window x={68} y={112} />
    <Window x={94} y={112} />
    <path className="xmas-white" d="M14 156q22-9 44-2 18-6 34-1 20-7 32 3v6H14z" />
  </g>
)
