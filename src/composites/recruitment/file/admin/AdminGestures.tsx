'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { Section } from '@/components/structures/page/Section'
import { ActivateAccountsDialog } from '@/composites/onboarding/ActivateAccountsDialog'
import { CloseRecruitmentDialog } from '@/composites/recruitment/CloseRecruitmentDialog'
import { useRecruitmentState } from '@/composites/recruitment/file/RecruitmentFileContext'
import { AdminCell } from '@/composites/shared/AdminCell'
import { ACCOUNT_ACTIVATION_COPY } from '@/declarations/onboarding/copy'
import { RECRUITMENT_ADMIN_COPY } from '@/declarations/recruitment/adminCopy'
import { MEMBER_ADMIN } from '@/declarations/ui/variants'
import { FINISHED_RECRUITMENT_STATUSES } from '@/utils/constants/organisation/recruitment'
import { formatDay } from '@/utils/format/time/dates'
import { fillTemplate } from '@/utils/format/text/strings'

/**
 * Closing & account activation
 * @return {JSX.Element}
 */

export const AdminGestures = () => {
  const router = useRouter()
  const { detail, file, can } = useRecruitmentState()
  const [pending, setPending] = useState<'close' | 'activate' | null>(null)
  const { summary } = detail
  const { activatedAt } = file.activation
  const isFinished = FINISHED_RECRUITMENT_STATUSES.includes(summary.status)
  const dismiss = () => setPending(null)

  return (
    <Section title={RECRUITMENT_ADMIN_COPY.sectionGestures} raised>
      <div className={MEMBER_ADMIN.split}>
        <AdminCell
          label={RECRUITMENT_ADMIN_COPY.close}
          note={RECRUITMENT_ADMIN_COPY.closeNote}
          detail={isFinished ? RECRUITMENT_ADMIN_COPY.closed : undefined}
          disabled={!can.manage || isFinished}
          onClick={() => setPending('close')}
        />
        <AdminCell
          label={ACCOUNT_ACTIVATION_COPY.action}
          note={RECRUITMENT_ADMIN_COPY.activateNote}
          detail={
            activatedAt
              ? fillTemplate(ACCOUNT_ACTIVATION_COPY.activatedOn, { day: formatDay(activatedAt) })
              : undefined
          }
          disabled={!can.manageLinks || activatedAt !== null}
          onClick={() => setPending('activate')}
        />
      </div>
      <CloseRecruitmentDialog
        sessionId={pending === 'close' ? summary.id : null}
        onClose={dismiss}
        onClosed={() => router.refresh()}
      />
      <ActivateAccountsDialog
        open={pending === 'activate'}
        isSaving={file.isSaving}
        onActivate={file.activateAccounts}
        onClose={dismiss}
      />
    </Section>
  )
}
