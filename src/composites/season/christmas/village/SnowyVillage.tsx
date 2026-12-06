import Image from 'next/image'

import { SantaHat } from '@/composites/season/christmas/SantaHat'
import { Church } from '@/composites/season/christmas/village/Church'
import { Cottage } from '@/composites/season/christmas/village/Cottage'
import { Pine } from '@/composites/season/christmas/village/Pine'
import { Snowbank } from '@/composites/season/christmas/village/Snowbank'
import { CHRISTMAS } from '@/declarations/ui/blocks/shell/layout/christmas'
import { VILLAGE } from '@/declarations/ui/decor/village'

/**
 * Snowy banner decor
 * @return {JSX.Element}
 */

export const SnowyVillage = () => (
  <div className={CHRISTMAS.village} aria-hidden="true">
    <Snowbank />
    <svg className="xmas-houses" viewBox={VILLAGE.viewBox} preserveAspectRatio="xMaxYMax meet">
      {VILLAGE.backPines.map((place) => (
        <Pine key={place} transform={place} />
      ))}
      <Church transform={VILLAGE.church} />
      {VILLAGE.cottages.map((place) => (
        <Cottage key={place} transform={place} />
      ))}
      {VILLAGE.frontPines.map((place) => (
        <Pine key={place} transform={place} />
      ))}
      <path className="xmas-white" d="M-20 180Q60 164 150 174T330 172 480 170 580 168V182H-20Z" />
    </svg>
    <div className={CHRISTMAS.badge}>
      <Image
        src="/memora-brain.png"
        alt=""
        width={420}
        height={471}
        className={CHRISTMAS.badgeMark}
      />
      <SantaHat className="xmas-hat-badge" />
    </div>
  </div>
)
