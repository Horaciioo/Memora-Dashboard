import { ChristmasTree } from '@/components/elements/display/glyphs/ChristmasTree'
import type { AbsenceChoice } from '@/declarations/absences/choices'
import { ABSENCE_WIZARD } from '@/declarations/ui/variants'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { cn } from '@/utils/classnames'
import { AbsenceThemes } from '@/utils/constants/organisation/absences'

export interface AbsenceChoicesProps<Value extends string> {
  label: string
  choices: AbsenceChoice<Value>[]
  picked: Value | null
  onPick: (value: Value) => void
}

/**
 * Rows answering one step of a declaration
 * @param {AbsenceChoicesProps} props - Answers and the one held
 * @return {JSX.Element}
 */

export const AbsenceChoices = <Value extends string>({
  label,
  choices,
  picked,
  onPick,
}: AbsenceChoicesProps<Value>) => {
  const Check = ICONS.picked

  return (
    <div className={ABSENCE_WIZARD.choices} role="group" aria-label={label}>
      {choices.map((choice) => {
        const isPicked = choice.value === picked

        return (
          <button
            key={choice.value}
            type="button"
            aria-pressed={isPicked}
            className={ABSENCE_WIZARD.choice}
            onClick={() => onPick(choice.value)}
          >
            {choice.value === AbsenceThemes.Christmas && (
              <ChristmasTree className={ABSENCE_WIZARD.choiceGlyph} />
            )}
            <span className={ABSENCE_WIZARD.choiceBody}>
              <span className={ABSENCE_WIZARD.choiceLabel}>{choice.label}</span>
              <span className={ABSENCE_WIZARD.choiceText}>{choice.description}</span>
            </span>
            <span
              className={cn(
                ABSENCE_WIZARD.choiceMark,
                isPicked ? ABSENCE_WIZARD.choiceMarkPicked : ABSENCE_WIZARD.choiceMarkIdle
              )}
              aria-hidden="true"
            >
              {isPicked && <Check className={ABSENCE_WIZARD.choiceCheck} />}
            </span>
          </button>
        )
      })}
    </div>
  )
}
