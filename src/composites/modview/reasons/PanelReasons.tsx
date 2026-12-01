'use client'

import { createContext, useContext, useMemo } from 'react'
import type { ReactNode } from 'react'

import { panelChoices } from '@/core/lib/modview/moderation/reasons'
import type { ModReasonChoice } from '@/types/live/modview'
import type { SanctionPanelView } from '@/types/live/sanctions'

const PanelReasonsContext = createContext<ModReasonChoice[]>([])

/**
 * Hands the panel reasons to every sanction box below
 * @param {Object} props - Provider props
 * @param {SanctionPanelView | null} props.panel - Creator panel
 * @param {ReactNode} props.children - Mod View
 * @return {JSX.Element}
 */

export const PanelReasonsProvider = ({
  panel,
  children,
}: {
  panel: SanctionPanelView | null
  children: ReactNode
}) => {
  const choices = useMemo(() => panelChoices(panel?.offenses ?? []), [panel])

  return <PanelReasonsContext value={choices}>{children}</PanelReasonsContext>
}

/**
 * Panel reasons of the live
 * @return {ModReasonChoice[]} - Choices, empty without a panel
 */

export const usePanelReasons = (): ModReasonChoice[] => useContext(PanelReasonsContext)
