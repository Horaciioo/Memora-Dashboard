import type { Metadata } from 'next'
import { PageHeader } from '@/components/structures/page/header/PageHeader'
import { Section } from '@/components/structures/page/Section'
import { ConsoleRow } from '@/composites/system/ConsoleRow'
import { requireSystem } from '@/core/wrappers/requireUser'
import { ROUTES } from '@/declarations/navigation'
import { SYSTEM_COPY } from '@/declarations/system/copy'
import { SYSTEM_GROUPS, systemScreensOfGroup } from '@/declarations/system/navigation/screens'
import { GROUP_STYLES, HOME_STYLES, PAGE_STYLES } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export const metadata: Metadata = { title: SYSTEM_COPY.title }

/**
 * Hub of the system screens
 * @return {Promise<JSX.Element>} - System index
 */

export default async function SystemPage() {
  const { session } = await requireSystem()

  return (
    <div className={PAGE_STYLES.wrapper}>
      <PageHeader title={SYSTEM_COPY.title} />

      <div className={cn(GROUP_STYLES.spaced, 'mx-auto w-full max-w-3xl')}>
        {SYSTEM_GROUPS.map((group) => (
          <Section key={group.key} title={group.label} bare>
            <div className={HOME_STYLES.rows}>
              {systemScreensOfGroup(group.key, session.isRoot).map((screen) => (
                <ConsoleRow
                  key={screen.route}
                  href={ROUTES[screen.route]}
                  icon={screen.icon}
                  label={screen.label}
                />
              ))}
            </div>
          </Section>
        ))}
      </div>
    </div>
  )
}
