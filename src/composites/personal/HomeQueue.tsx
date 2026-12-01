'use client'

import { useRouter } from 'next/navigation'

import { Section } from '@/components/structures/page/Section'
import { HomeTaskGroups } from '@/composites/personal/HomeTaskGroups'
import { homeEntries } from '@/core/lib/personal/homeEntries'
import type { HomeWaiting } from '@/core/lib/personal/homeEntries'
import { useAssistantDock } from '@/core/store/assistantDock'
import { ROUTES } from '@/declarations/navigation'
import { PERSONAL_COPY } from '@/declarations/personal/copy'
import { HOME_PLAN } from '@/declarations/ui/variants'
import { useAuthContext } from '@/managers/infrastructure/Security/AuthManager'
import { Permissions } from '@/utils/constants/access/permissions'

/**
 * Everything waiting on the member, one line per kind, each one talked through by Memora
 * @param {HomeWaiting} waiting - Everything waiting on the member
 * @return {JSX.Element}
 */

export const HomeQueue = (waiting: HomeWaiting) => {
  const router = useRouter()
  const { can } = useAuthContext()
  const entries = homeEntries(waiting)

  // On her page for those who have it, in the corner chat for the others
  const walk = (group: string) => {
    const items = entries.filter((entry) => entry.group === group).map((entry) => entry.talk)
    const focus = {
      scenario: 'todo' as const,
      entry: 'walk',
      data: { group, items: JSON.stringify(items) },
    }

    if (!can(Permissions.IntelligenceUse)) return useAssistantDock.getState().talk(focus)

    useAssistantDock.getState().carry(focus)
    router.push(ROUTES.intelligence)
  }

  return (
    <Section title={PERSONAL_COPY.todoTitle} bare>
      {entries.length === 0 ? (
        <p className={HOME_PLAN.empty}>{PERSONAL_COPY.todoEmpty}</p>
      ) : (
        <HomeTaskGroups entries={entries} onWalk={walk} />
      )}
    </Section>
  )
}
