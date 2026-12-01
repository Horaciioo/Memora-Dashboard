'use client'

import { SelectMenu } from '@/components/elements/forms/selects/SelectMenu'
import { useReasonChoices } from '@/composites/modview/reasons/useReasonChoices'
import { REASON_COPY, REASON_SOURCES } from '@/declarations/modview/actions/reasons'
import { MODVIEW_REASONS } from '@/declarations/ui/variants'
import type { ModReasonChoice, ModReasonKind } from '@/types/live/actions'

export interface ReasonMenusProps {
  kind: ModReasonKind
  // Reason in the field
  value: string
  onPick: (text: string) => void
}

/**
 * Every reason in one menu, the panel ones in another
 * @param {ReasonMenusProps} props - Sanction, value and pick handler
 * @return {JSX.Element}
 */

export const ReasonMenus = ({ kind, value, onPick }: ReasonMenusProps) => {
  const { all, panel } = useReasonChoices(kind)
  const menus: { label: string; choices: ModReasonChoice[]; isTagged: boolean }[] = [
    { label: REASON_COPY.all, choices: all, isTagged: true },
    { label: REASON_COPY.panel, choices: panel, isTagged: false },
  ]

  return (
    <div className={MODVIEW_REASONS.menus}>
      {menus.map(({ label, choices, isTagged }) => (
        <SelectMenu
          key={label}
          size="large"
          label={label}
          placeholder={label}
          disabled={choices.length === 0}
          options={choices.map((choice) => ({
            value: choice.id,
            label: choice.name,
            ...(isTagged && { tag: REASON_SOURCES[choice.source] }),
          }))}
          value={choices.find((choice) => choice.text === value)?.id ?? ''}
          onChange={(id) => {
            const picked = choices.find((choice) => choice.id === id)
            if (picked) onPick(picked.text)
          }}
        />
      ))}
    </div>
  )
}
