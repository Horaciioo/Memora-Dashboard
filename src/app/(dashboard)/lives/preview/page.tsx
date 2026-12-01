import type { Metadata } from 'next'
import { forbidden } from 'next/navigation'
import { ModViewPreview } from '@/composites/modview/layout/ModViewPreview'
import { readDemoPanel } from '@/core/services/lives/modview/PreviewService'
import { requirePermission } from '@/core/wrappers/requireUser'
import { MODVIEW_PREVIEW_COPY } from '@/declarations/modview/demo/preview'
import { MODVIEW_PAGE } from '@/declarations/ui/variants'
import { Permissions } from '@/utils/constants/access/permissions'

export const metadata: Metadata = { title: MODVIEW_PREVIEW_COPY.title }

/**
 * Mod View played on a scripted evening
 * @return {Promise<JSX.Element>} - Preview page
 */

export default async function ModViewPreviewPage() {
  const { session, access, scope } = await requirePermission(Permissions.LiveRead)
  if (!access.isAdmin) forbidden()

  const { panel, levelNames } = await readDemoPanel(await scope())

  return (
    <div className={MODVIEW_PAGE.wrapper}>
      <h1 className={MODVIEW_PAGE.title}>{MODVIEW_PREVIEW_COPY.title}</h1>
      <ModViewPreview panel={panel} levelNames={levelNames} actorName={session.displayName} />
    </div>
  )
}
