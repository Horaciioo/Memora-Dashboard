'use client'

import { DirectivesPanel } from '@/composites/modview/directives/DirectivesPanel'
import { useLiveDirectives } from '@/core/hooks/data/lives/useLiveDirectives'
import { DIRECTIVES_COPY as COPY } from '@/declarations/lives/directives'
import { MODVIEW_MOBILE } from '@/declarations/ui/variants'

export interface MobileDirectivesBoxProps {
  liveId?: string
  canAdd: boolean
}

/**
 * Directives box of the info page
 * @param {MobileDirectivesBoxProps} props - Box props
 * @return {JSX.Element}
 */

export const MobileDirectivesBox = ({ liveId, canAdd }: MobileDirectivesBoxProps) => (
  <section className={MODVIEW_MOBILE.box}>
    <h2 className={MODVIEW_MOBILE.boxTitle}>{COPY.title}</h2>
    {liveId ? (
      <DirectivesList liveId={liveId} canAdd={canAdd} />
    ) : (
      <p className={MODVIEW_MOBILE.boxEmpty}>{COPY.empty}</p>
    )}
  </section>
)

// Panel of a real live
const DirectivesList = ({ liveId, canAdd }: { liveId: string; canAdd: boolean }) => {
  const state = useLiveDirectives(liveId, true)

  return <DirectivesPanel state={state} canAdd={canAdd} />
}
