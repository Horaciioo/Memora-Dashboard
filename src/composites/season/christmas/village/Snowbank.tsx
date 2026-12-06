import { VillageDefs } from '@/composites/season/christmas/village/VillageDefs'

/**
 * Drifts along the banner foot
 * @return {JSX.Element}
 */

export const Snowbank = () => (
  <svg className="xmas-bank" viewBox="0 0 1200 60" preserveAspectRatio="none">
    <VillageDefs />
    <path
      className="xmas-bank-back"
      d="M0 36C120 20 210 44 340 32S560 12 700 28 960 40 1060 20 1170 18 1200 24V60H0Z"
    />
    <path
      className="xmas-white"
      d="M0 48C90 36 190 56 310 47S520 34 660 46 900 56 1010 40 1150 36 1200 42V60H0Z"
    />
  </svg>
)
