'use client'

import { Input } from '@/components/elements/forms/inputs/Input'
import { Textarea } from '@/components/elements/forms/inputs/Textarea'
import { SelectMenu } from '@/components/elements/forms/selects/SelectMenu'
import { MODVIEW_ACTION_KINDS, MODVIEW_ACTION_LIMITS } from '@/declarations/modview/actions/actions'
import { REASON_COPY, REASON_KINDS, REASON_LIMITS } from '@/declarations/modview/actions/reasons'
import {
  MODVIEW_ACTION_EDITOR,
  MODVIEW_CHAT_BUTTONS,
  MODVIEW_WARN,
} from '@/declarations/ui/variants'
import type { ModReasonKind, ModSavedReason } from '@/types/live/modview'

const KIND_OPTIONS = REASON_KINDS.map((kind) => ({
  value: kind,
  label: MODVIEW_ACTION_KINDS[kind].label,
}))

export interface ReasonEditorProps {
  reason: ModSavedReason
  onChange: (patch: Partial<ModSavedReason>) => void
}

/**
 * Fields of one reason: sanction, name, description
 * @param {ReasonEditorProps} props - Reason and change handler
 * @return {JSX.Element}
 */

export const ReasonEditor = ({ reason, onChange }: ReasonEditorProps) => (
  <div className={MODVIEW_ACTION_EDITOR.editor}>
    <div className={MODVIEW_ACTION_EDITOR.field}>
      <span className={MODVIEW_ACTION_EDITOR.label}>{REASON_COPY.kind}</span>
      <SelectMenu
        options={KIND_OPTIONS}
        value={reason.kind}
        label={REASON_COPY.kind}
        onChange={(kind) => onChange({ kind: kind as ModReasonKind })}
      />
    </div>
    <div className={MODVIEW_ACTION_EDITOR.field}>
      <span className={MODVIEW_ACTION_EDITOR.label}>{REASON_COPY.name}</span>
      <Input
        value={reason.name}
        maxLength={REASON_LIMITS.maxName}
        placeholder={REASON_COPY.nameHint}
        aria-label={REASON_COPY.name}
        onChange={(event) => onChange({ name: event.target.value })}
      />
    </div>
    <div className={MODVIEW_ACTION_EDITOR.field}>
      <span className={MODVIEW_ACTION_EDITOR.label}>{REASON_COPY.text}</span>
      <Textarea
        className={MODVIEW_WARN.field}
        value={reason.text}
        invalid={!reason.text.trim()}
        maxLength={MODVIEW_ACTION_LIMITS.maxReason}
        placeholder={REASON_COPY.textHint}
        aria-label={REASON_COPY.text}
        onChange={(event) => onChange({ text: event.target.value })}
      />
      {!reason.text.trim() && (
        <p className={MODVIEW_CHAT_BUTTONS.note}>{REASON_COPY.textMissing}</p>
      )}
    </div>
  </div>
)
