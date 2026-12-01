import type { ReactNode } from 'react'

import { StatusBar } from '@/composites/pwa/join/guide/shared/StatusBar'
import { cn } from '@/utils/classnames'

export interface DeviceProps {
  // Palette & shape class
  os: 'os-ios' | 'os-one' | 'os-droid'
  // Dims page behind overlays
  isVeiled?: boolean
  isWallpaper?: boolean
  children: ReactNode
}

/**
 * Handset around one screen
 * @param {DeviceProps} props - Device look & content
 * @return {JSX.Element}
 */

export const Device = ({ os, isVeiled, isWallpaper, children }: DeviceProps) => (
  <span
    className={cn('os-phone', os, isVeiled && 'os-veiled', isWallpaper && 'os-wallpaper')}
    aria-hidden="true"
  >
    <StatusBar />
    {children}
  </span>
)
