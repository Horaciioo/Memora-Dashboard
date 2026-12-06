import { CHRISTMAS } from '@/declarations/ui/blocks/shell/layout/christmas'

/**
 * Sleigh crossing the moon
 * @return {JSX.Element}
 */

export const SantaSleigh = () => (
  <div className={CHRISTMAS.sky} aria-hidden="true">
    <span className="xmas-moon" />
    <span className="xmas-sleigh">
      <span />
    </span>
  </div>
)
