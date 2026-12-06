import { CopyValue } from '@/components/elements/actions/CopyValue'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { MEMBER_ADMIN, STEERING_STYLES } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface SessionStateProps {
  // Before & stressed & after
  sentence: readonly [string, string, string]
  tone: 'success' | 'caution'
  idLabel: string
  sessionId: string
}

/**
 * Session state beside its identifier
 * @param {SessionStateProps} props - State & identifier
 * @return {JSX.Element}
 */

export const SessionState = ({ sentence, tone, idLabel, sessionId }: SessionStateProps) => {
  const [before, emphasis, after] = sentence
  const Icon = ICONS[tone === 'success' ? 'picked' : 'warning']
  const colour = MEMBER_ADMIN.stateTones[tone]

  return (
    <div className={STEERING_STYLES.halves}>
      <p className={STEERING_STYLES.half}>
        <Icon className={cn(MEMBER_ADMIN.stateGlyph, colour)} aria-hidden="true" />
        <span>
          {before}
          <span className={cn(MEMBER_ADMIN.stateEmphasis, colour)}>{emphasis}</span>
          {after}
        </span>
      </p>
      <p className={STEERING_STYLES.half}>
        <span className={STEERING_STYLES.label}>{idLabel}</span>
        <CopyValue value={sessionId} />
      </p>
    </div>
  )
}
