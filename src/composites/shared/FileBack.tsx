'use client'

import { useRouter } from 'next/navigation'
import { createPortal } from 'react-dom'

import { useBannerHost } from '@/core/hooks/interaction/layout/useBannerHost'
import { PAGE_TABS_HOST_ID } from '@/declarations/ui/decor/banners/hosts'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { FILE_RAIL } from '@/declarations/ui/variants'

export interface FileBackProps {
  label: string
  href: string
}

/**
 * Way back
 * @param {FileBackProps} props - Label & target
 * @return {JSX.Element}
 */

export const FileBack = ({ label, href }: FileBackProps) => {
  const router = useRouter()
  const host = useBannerHost(PAGE_TABS_HOST_ID)
  const Arrow = ICONS.back

  const button = (className: string, labelClass?: string) => (
    <button type="button" title={label} onClick={() => router.push(href)} className={className}>
      <Arrow className="size-4" aria-hidden="true" />
      <span className={labelClass}>{label}</span>
    </button>
  )

  return (
    <>
      {button(FILE_RAIL.backInline)}
      {host && createPortal(button(FILE_RAIL.back, FILE_RAIL.backLabel), host)}
    </>
  )
}
