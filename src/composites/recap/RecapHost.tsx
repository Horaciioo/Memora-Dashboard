'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { RecapBubble } from '@/composites/recap/RecapBubble'

import { RecapGuideHost } from '@/composites/recap/RecapGuideHost'
import { useRecapPresence } from '@/core/hooks/data/system/useRecapPresence'
import { hasNews } from '@/core/lib/recap/worth'
import { varied } from '@/core/lib/assistant/language/variants'
import { useAssistantDock } from '@/core/store/assistantDock'
import { useRecapStore } from '@/core/store/recap'
import { RECAP_VARIANTS } from '@/declarations/assistant/variants/recap'
import { useAuthContext } from '@/managers/infrastructure/Security/AuthManager'
import { Permissions } from '@/utils/constants/access/permissions'
import { ASSISTANT_SETTINGS } from '@/declarations/assistant/settings'
import { ROUTES } from '@/declarations/navigation'
import { SECOND_MS } from '@/utils/constants/time'

/**
 * Welcomes the member back
 * @return {JSX.Element}
 */

export const RecapHost = () => {
  useRecapPresence()
  const router = useRouter()
  const pathname = usePathname()
  const shownCount = useRecapStore((state) => state.shownCount)
  const { can } = useAuthContext()
  const hasPage = can(Permissions.IntelligenceUse)

  // Recap by hand leads to page
  useEffect(() => {
    if (shownCount === 0 || pathname === ROUTES.intelligence) return

    if (useRecapStore.getState().isManual) {
      router.push(ROUTES.intelligence)

      return
    }

    // Bubble speaks for them
    if (hasPage || !hasNews(useRecapStore.getState().recap)) return

    const say = useAssistantDock.getState().say
    say(varied('recap.waiting', RECAP_VARIANTS.waiting))
    const timer = window.setTimeout(
      () => say(null),
      ASSISTANT_SETTINGS.nudgeShowSeconds * SECOND_MS
    )

    return () => window.clearTimeout(timer)
    // Only a new recap speaks
  }, [shownCount])

  return (
    <>
      <RecapGuideHost />
      <RecapBubble />
    </>
  )
}
