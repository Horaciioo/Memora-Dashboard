import type { Metadata } from 'next'

import { IntelligenceHero } from '@/composites/intelligence/IntelligenceHero'
import { IntelligenceRecap } from '@/composites/intelligence/IntelligenceRecap'
import { greetingOf } from '@/core/lib/intelligence/greeting'
import { lacksPushDevice } from '@/core/services/push/appTalk'
import { requirePermission } from '@/core/wrappers/requireUser'
import { INTELLIGENCE_COPY } from '@/declarations/intelligence/copy'
import { INTELLIGENCE_STYLES } from '@/declarations/ui/variants'
import { Permissions } from '@/utils/constants/access/permissions'

export const metadata: Metadata = { title: INTELLIGENCE_COPY.pageTitle }

/**
 * Memora Intelligence
 * @return {Promise<JSX.Element>} - Page
 */

export default async function IntelligencePage() {
  const { session } = await requirePermission(Permissions.IntelligenceUse)
  const title = greetingOf(session.displayName.split(' ')[0])
  const needsApp = await lacksPushDevice(session)

  return (
    <div className={INTELLIGENCE_STYLES.page}>
      <IntelligenceHero title={title} needsApp={needsApp} />
      <IntelligenceRecap />
    </div>
  )
}
