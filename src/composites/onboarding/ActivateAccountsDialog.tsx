import { ConfirmDialog } from '@/components/structures/overlays/ConfirmDialog'
import { ACCOUNT_ACTIVATION_COPY } from '@/declarations/onboarding/copy'

export interface ActivateAccountsDialogProps {
  open: boolean
  isSaving: boolean
  onActivate: () => Promise<boolean>
  onClose: () => void
}

/**
 * Guard before opening the accounts
 * @param {ActivateAccountsDialogProps} props - State & callbacks
 * @return {JSX.Element}
 */

export const ActivateAccountsDialog = ({
  open,
  isSaving,
  onActivate,
  onClose,
}: ActivateAccountsDialogProps) => (
  <ConfirmDialog
    open={open}
    title={ACCOUNT_ACTIVATION_COPY.confirmTitle}
    description={ACCOUNT_ACTIVATION_COPY.confirmDescription}
    confirmLabel={ACCOUNT_ACTIVATION_COPY.action}
    pending={isSaving}
    onConfirm={() => {
      void onActivate()
      onClose()
    }}
    onCancel={onClose}
  />
)
