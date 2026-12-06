'use client'

import { useState } from 'react'

import { AddRow } from '@/components/structures/inline/AddRow'
import { DirectivesComposer } from '@/composites/modview/directives/DirectivesComposer'
import type { LiveDirectivesState } from '@/core/hooks/data/lives/useLiveDirectives'
import { DIRECTIVES_COPY as COPY } from '@/declarations/lives/directives'
import { MODVIEW_DIRECTIVES as STYLES } from '@/declarations/ui/variants'

export interface DirectivesPanelProps {
  state: LiveDirectivesState
  canAdd: boolean
}

/**
 * Directives of the live & add row
 * @param {DirectivesPanelProps} props - Panel props
 * @return {JSX.Element}
 */

export const DirectivesPanel = ({ state, canAdd }: DirectivesPanelProps) => {
  const [isWriting, setWriting] = useState(false)

  return (
    <div className={STYLES.box}>
      <div className={STYLES.list}>
        {state.directives.length === 0 && <p className={STYLES.empty}>{COPY.empty}</p>}
        {state.directives.map((directive) => (
          <p key={directive.id} className={STYLES.item}>
            {directive.body}
          </p>
        ))}
      </div>

      {canAdd &&
        (isWriting ? (
          <DirectivesComposer
            isSending={state.isSending}
            onSubmit={state.add}
            onClose={() => setWriting(false)}
          />
        ) : (
          <AddRow label={COPY.add} className={STYLES.add} onClick={() => setWriting(true)} />
        ))}
    </div>
  )
}
