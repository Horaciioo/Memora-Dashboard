'use client'

import { useBanDetail } from '@/core/hooks/data/lives/viewer/useBanDetail'
import { MODVIEW_USER_COPY } from '@/declarations/modview/copy'
import { MODVIEW_USER } from '@/declarations/ui/variants'

export interface ViewerBanBoxProps {
  liveId: string | null
  chatterId: string
}

/**
 * Banned viewer stream notice
 * @param {string | null} liveId - Live
 * @param {string} chatterId - Viewer
 * @return {JSX.Element | null}
 */

export const ViewerBanBox = ({ liveId, chatterId }: ViewerBanBoxProps) => {
  const { detail } = useBanDetail(liveId, chatterId)
  if (!detail || !detail.bannedAt) return null

  return (
    <p className={MODVIEW_USER.banBox} role="status">
      {detail.reason
        ? MODVIEW_USER_COPY.bannedWith.replace('{reason}', detail.reason)
        : MODVIEW_USER_COPY.bannedPlain}
    </p>
  )
}
