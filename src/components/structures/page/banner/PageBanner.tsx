import type { ReactNode } from 'react'
import { Breadcrumbs } from '@/components/structures/page/header/Breadcrumbs'
import { BannerTools } from '@/components/structures/page/banner/BannerTools'
import { RouteMaturity } from '@/components/structures/page/states/RouteMaturity'
import { BannerHero } from '@/components/structures/page/banner/BannerHero'
import { BannerArt } from '@/components/structures/page/banner/BannerArt'
import { SeasonVillage } from '@/composites/season/christmas/village/SeasonVillage'
import { PAGE_TABS_HOST_ID } from '@/declarations/ui/decor/banners/hosts'
import { PAGE_STYLES } from '@/declarations/ui/variants'

export interface PageBannerProps {
  title: string
  // Page already has its own h1
  isLabel?: boolean
  // Photograph & trail only
  isBare?: boolean
  // Two to six words under title
  heroDescription?: string
  // Picture replacing the area's own
  image?: string | null
  // Portrait standing before the title
  lead?: ReactNode
  // Collaborative portraits in the banner tools
  showPresence?: boolean
  trailingTools?: ReactNode
  // Small line under the title
  children?: ReactNode
}

/**
 * Page banner with area photo
 * @param {string} title - Title over the photograph
 * @param {boolean} [isLabel] - The title names the area
 * @param {boolean} [isBare] - Trail only
 * @param {string} [heroDescription] - Faint line under the title
 * @param {string | null} [image] - Picture replacing the area's own
 * @param {ReactNode} [lead] - Portrait before the title
 * @param {boolean} [showPresence] - Shows collaborative portraits
 * @param {ReactNode} [trailingTools] - Extra controls
 * @param {ReactNode} [children] - Line under the title
 * @return {JSX.Element}
 */

export const PageBanner = ({
  title,
  isLabel,
  isBare,
  heroDescription,
  image,
  lead,
  showPresence = true,
  trailingTools,
  children,
}: PageBannerProps) => {
  const Title = isLabel ? 'p' : 'h1'

  return (
    <>
      <div className={PAGE_STYLES.banner}>
        <BannerArt image={image} />
        <SeasonVillage />
        <div className={PAGE_STYLES.bannerBar}>
          <Breadcrumbs current={title} />
          <BannerTools title={title} showPresence={showPresence} trailingTools={trailingTools} />
        </div>
        {!isBare && (
          <div className={PAGE_STYLES.bannerFoot}>
            <div className={PAGE_STYLES.bannerTitleRow}>
              {lead}
              <Title className={PAGE_STYLES.bannerTitle} title={title}>
                <span className={PAGE_STYLES.bannerTitleText}>{title}</span>
              </Title>
              <RouteMaturity />
            </div>
            <BannerHero text={heroDescription} />
            {children}
          </div>
        )}
      </div>
      <div id={PAGE_TABS_HOST_ID} className={PAGE_STYLES.tabsHost} />
    </>
  )
}
