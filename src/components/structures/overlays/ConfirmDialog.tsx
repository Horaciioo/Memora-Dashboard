'use client'

import { Button } from '@/components/elements/actions/Button'
import type { ButtonVariant } from '@/declarations/ui/variants'
import { Dialog } from '@/components/structures/overlays/Dialog'
import { ACTION_COPY } from '@/declarations/ui/copy'
import type { Tone } from '@/declarations/ui/theme/shared'

export interface ConfirmDialogProps {
  open: boolean
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  // Look of the dismissing button
  cancelVariant?: ButtonVariant
  // Weight of the gesture
  tone?: Tone
  pending?: boolean
  onConfirm: () => void
  onCancel: () => void
}

/**
 * Two button overlay guarding a gesture that cannot be taken back
 * @param {boolean} open - Overlay is mounted
 * @param {string} title - What is about to happen
 * @param {string} [description] - Consequence of confirming
 * @param {string} [confirmLabel] - Accessible name of the confirming button
 * @param {string} [cancelLabel] - Name of the dismissing button
 * @param {ButtonVariant} [cancelVariant] - Look of the dismissing button
 * @param {Tone} [tone] - Weight of the gesture
 * @param {boolean} [pending] - Blocks both buttons while the action runs
 * @param {() => void} onConfirm - Confirm handler
 * @param {() => void} onCancel - Dismiss handler
 * @return {JSX.Element}
 */

export const ConfirmDialog = ({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel,
  cancelVariant,
  tone = 'danger',
  pending,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => {
  const isDestructive = tone === 'danger'

  const confirmName = pending
    ? isDestructive
      ? ACTION_COPY.deleting
      : ACTION_COPY.saving
    : (confirmLabel ?? ACTION_COPY.confirm)

  return (
    <Dialog
      open={open}
      onClose={onCancel}
      title={title}
      size="xs"
      footer={
        <>
          <Button variant={cancelVariant} onClick={onCancel} disabled={pending}>
            {cancelLabel ?? ACTION_COPY.cancel}
          </Button>
          <Button
            variant={isDestructive ? 'danger' : 'primary'}
            onClick={onConfirm}
            isLoading={pending}
          >
            {confirmName}
          </Button>
        </>
      }
    >
      {description && <p className="text-sm text-[var(--color-ink-subtle)]">{description}</p>}
    </Dialog>
  )
}
