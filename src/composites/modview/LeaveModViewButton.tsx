'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { Dialog } from '@/components/structures/overlays/Dialog'
import { useMutation } from '@/core/hooks/data/system/useMutation'
import { apiPost } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { MODVIEW_COPY } from '@/declarations/modview/copy'
import { ROUTES } from '@/declarations/navigation'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { MODVIEW_SIDEBAR } from '@/declarations/ui/variants'

export interface LeaveModViewButtonProps {
  liveId: string
}

/**
 * Exit glyph asking whether the member stops moderating before leaving
 * @param {string} liveId - Live left
 * @return {JSX.Element}
 */

export const LeaveModViewButton = ({ liveId }: LeaveModViewButtonProps) => {
  const [isAsking, setAsking] = useState(false)
  const { isSaving, run } = useMutation()
  const router = useRouter()
  const ExitIcon = ICONS.signOut

  // Leave, still moderating
  const leave = () => router.push(ROUTES.dashboard)

  // Stop moderating then leave
  const stop = async () => {
    const stopped = await run(() => apiPost(API_ROUTES.liveModStop(liveId), {}))
    if (stopped) router.push(ROUTES.dashboard)
  }

  return (
    <>
      <button
        type="button"
        className={MODVIEW_SIDEBAR.button}
        aria-label={MODVIEW_COPY.back}
        title={MODVIEW_COPY.back}
        onClick={() => setAsking(true)}
      >
        <ExitIcon className={MODVIEW_SIDEBAR.icon} aria-hidden="true" />
      </button>
      <Dialog
        open={isAsking}
        onClose={() => setAsking(false)}
        title={MODVIEW_COPY.leaveTitle}
        size="lg"
        footer={
          <div className={MODVIEW_SIDEBAR.leaveChoices}>
            <Button
              variant="secondary"
              className={MODVIEW_SIDEBAR.leaveButton}
              disabled={isSaving}
              onClick={() => setAsking(false)}
            >
              {MODVIEW_COPY.leaveStay}
            </Button>
            <Button
              variant="success"
              className={MODVIEW_SIDEBAR.leaveButton}
              disabled={isSaving}
              onClick={leave}
            >
              {MODVIEW_COPY.leaveKeep}
            </Button>
            <Button
              variant="danger"
              className={MODVIEW_SIDEBAR.leaveButton}
              isLoading={isSaving}
              onClick={() => void stop()}
            >
              {MODVIEW_COPY.leaveStop}
            </Button>
          </div>
        }
      >
        <p className="text-sm text-[var(--color-ink-subtle)]">
          {MODVIEW_COPY.leaveLeadBefore}
          <strong className="font-bold text-[var(--color-ink)]">
            {MODVIEW_COPY.leaveLeadStrong}
          </strong>
          {MODVIEW_COPY.leaveLeadAfter}
        </p>
      </Dialog>
    </>
  )
}
