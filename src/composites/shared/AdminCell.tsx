import { Button } from '@/components/elements/actions/Button'
import { MEMBER_ADMIN } from '@/declarations/ui/variants'

export interface AdminCellProps {
  label: string
  note: string
  variant?: 'primary' | 'danger'
  isLoading?: boolean
  disabled?: boolean
  // Extra line under note
  detail?: string
  onClick: () => void
}

/**
 * Filled gesture & its note
 * @param {AdminCellProps} props - Label
 * @return {JSX.Element}
 */

export const AdminCell = ({
  label,
  note,
  variant = 'primary',
  isLoading,
  disabled,
  detail,
  onClick,
}: AdminCellProps) => (
  <div className={MEMBER_ADMIN.cell}>
    <Button variant={variant} isLoading={isLoading} disabled={disabled} onClick={onClick}>
      {label}
    </Button>
    <p className={MEMBER_ADMIN.cellNote}>{note}</p>
    {detail && <p className={MEMBER_ADMIN.cellDetail}>{detail}</p>}
  </div>
)
