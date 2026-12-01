import { AppIcon } from '@/composites/pwa/join/guide/shared/AppIcon'

/**
 * Site seen behind menus
 * @return {JSX.Element}
 */

export const SitePage = () => (
  <span className="os-site">
    <AppIcon />
    <span className="os-skeleton" />
    <span className="os-skeleton os-skeleton-short" />
    <span className="os-site-button" />
  </span>
)
