import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { PageHeader } from '@/components/structures/page/header/PageHeader'
import { LegacyTrackView } from '@/composites/legacy/LegacyTrackView'
import { readTrack } from '@/core/services/academy/legacy/LegacyService'
import { requireUser } from '@/core/wrappers/requireUser'
import { LEGACY_COPY } from '@/declarations/academy/legacy/copy'
import { ROUTES } from '@/declarations/navigation'
import { PAGE_STYLES } from '@/declarations/ui/variants'
import { Permissions } from '@/utils/constants/access/permissions'

interface LegacyTrackPageProps {
  params: Promise<{ id: string }>
}

export const metadata: Metadata = { title: LEGACY_COPY.title }

/**
 * One Legacy track
 * @param {LegacyTrackPageProps} props - Track identifier
 * @return {Promise<JSX.Element>} - Track page
 */

export default async function LegacyTrackPage({ params }: LegacyTrackPageProps) {
  const { id } = await params
  const { access } = await requireUser()

  // Never open to moderators
  if (!access.isAdmin && !access.can(Permissions.LegacyRead)) redirect(ROUTES.dashboard)

  const detail = await readTrack(id).catch(() => null)
  if (!detail) redirect(ROUTES.legacy)

  return (
    <div className={PAGE_STYLES.wrapper}>
      <PageHeader title={LEGACY_COPY.title} />
      <LegacyTrackView
        detail={detail}
        canGrade={access.can(Permissions.LegacyManage)}
        canDecide={access.isAdmin && access.can(Permissions.LegacyManage)}
      />
    </div>
  )
}
