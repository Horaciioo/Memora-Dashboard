/**
 * Snow laden pine
 * @param {string} transform - Place on canvas
 * @return {JSX.Element}
 */

export const Pine = ({ transform }: { transform: string }) => (
  <g transform={transform}>
    <path className="xmas-wood-dark" d="M26 78h8v18h-8z" />
    <path
      className="xmas-needles"
      d="M30 0C36 11 41 17 48 22L40 23C45 32 50 38 57 43L47 43C52 53 56 59 64 66L52 65C55 72 58 77 62 82Q46 78 40 84Q34 78 28 84Q20 78 -2 82C2 77 5 72 8 65L-4 66C4 59 8 53 13 43L3 43C10 38 15 32 20 23L12 22C19 17 24 11 30 0Z"
    />
    <path
      className="xmas-white"
      d="M30 0C35 9 39 15 45 20Q40 19 37 24Q34 18 29 22Q25 18 21 23L15 20C21 15 25 9 30 0ZM20 34Q27 38 32 34T47 38L54 42Q47 41 45 46Q40 40 35 44Q29 39 23 45Q18 40 8 43ZM12 55Q22 61 30 56T50 59L60 65Q52 62 49 69Q43 62 37 67Q30 61 24 68Q18 61 2 65Z"
    />
  </g>
)
