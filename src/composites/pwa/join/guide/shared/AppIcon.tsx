import Image from 'next/image'

import { SYSTEM_LABELS } from '@/declarations/pwa/guides/labels/shared'
import { MANIFEST_ICON } from '@/declarations/pwa/guides/appIcon'

/**
 * Real Memora application icon
 * @return {JSX.Element}
 */

export const AppIcon = () => (
  <Image
    className="os-app-icon"
    src={MANIFEST_ICON}
    alt={SYSTEM_LABELS.app}
    width={96}
    height={96}
  />
)
