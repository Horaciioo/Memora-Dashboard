import type { Metadata } from 'next'
import { PageHeader } from '@/components/structures/page/header/PageHeader'
import { AcademyView } from '@/composites/academy/AcademyView'
import { academyScope } from '@/core/services/academy/AcademyScope'
import { listSessions, sessionFields } from '@/core/services/academy/AcademyService'
import { requirePermission } from '@/core/wrappers/requireUser'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { PAGE_STYLES } from '@/declarations/ui/variants'
import { Permissions } from '@/utils/constants/access/permissions'

export const metadata: Metadata = { title: ACADEMY_COPY.title }

/**
 * Academy board
 * @return {Promise<JSX.Element>} - Academy page
 */

export default async function AcademyPage() {
  const { session, access } = await requirePermission(Permissions.AcademyRead)
  const sessions = await listSessions(academyScope(session, access))
  const fields = await sessionFields(
    undefined,
    sessions.flatMap((entry) => entry.values.referentIds as string[])
  )

  return (
    <div className={PAGE_STYLES.wrapper}>
      <PageHeader title={ACADEMY_COPY.title} heroDescription={ACADEMY_COPY.heroDescription} />
      <AcademyView
        initialSessions={sessions}
        fields={fields}
        canManage={access.can(Permissions.AcademyManage)}
      />
    </div>
  )
}
