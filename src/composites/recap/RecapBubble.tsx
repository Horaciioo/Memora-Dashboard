'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'

import { MemoraBubble } from '@/composites/search/assistant/chat/MemoraBubble'
import { hasNews } from '@/core/lib/recap/worth'
import { varied } from '@/core/lib/assistant/language/variants'
import { useAssistantDock } from '@/core/store/assistantDock'
import { useRecapStore } from '@/core/store/recap'
import { RECAP_VARIANTS } from '@/declarations/assistant/variants/recap'
import { ROUTES } from '@/declarations/navigation'
import { useAuthContext } from '@/managers/infrastructure/Security/AuthManager'
import { Permissions } from '@/utils/constants/access/permissions'

/**
 * Memora offering the recap
 * @return {JSX.Element | null}
 */

export const RecapBubble = () => {
  const router = useRouter()
  const { can } = useAuthContext()
  // Her pages need no bubble
  const isOnPage = usePathname().startsWith(ROUTES.intelligence)
  const shownCount = useRecapStore((state) => state.shownCount)
  const isManual = useRecapStore((state) => state.isManual)
  const isWorthIt = useRecapStore((state) => hasNews(state.recap))
  const isChatOpen = useAssistantDock((state) => state.greeting !== null)
  // Recap already answered
  const [answered, setAnswered] = useState(0)
  const asked = useMemo(
    () => (shownCount > 0 ? varied('recap.waiting', RECAP_VARIANTS.waiting) : ''),
    [shownCount]
  )

  // Seen on its page
  if (isOnPage && answered !== shownCount) setAnswered(shownCount)

  if (!can(Permissions.IntelligenceUse) || !isWorthIt || isManual || isOnPage || isChatOpen)
    return null
  if (shownCount === 0 || answered === shownCount) return null

  // Talk handed to Memora Intelligence
  const enter = () => {
    setAnswered(shownCount)
    useAssistantDock
      .getState()
      .carry({ scenario: 'recap', entry: 'recap', data: { question: asked } })
    router.push(ROUTES.intelligence)
  }

  return (
    <MemoraBubble
      key={shownCount}
      text={asked}
      onEnter={enter}
      onDismiss={() => setAnswered(shownCount)}
    />
  )
}
