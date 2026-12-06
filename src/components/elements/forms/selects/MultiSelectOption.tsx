import type { MouseEvent } from 'react'
import { OptionLead } from '@/components/elements/forms/selects/OptionLead'
import { MaturityTag } from '@/components/elements/display/MaturityTag'
import { SELECT_MENU_SIZES, SELECT_MENU_STYLES } from '@/declarations/ui/variants'
import type { FieldOption, OptionMark as OptionMarkKind } from '@/types/content/forms'
import { cn } from '@/utils/classnames'

export interface MultiSelectOptionProps {
  option: FieldOption
  mark?: OptionMarkKind
  isSelected: boolean
  isBlocked?: boolean
  onToggle: (option: FieldOption, origin: { x: number; y: number }) => void
}

/**
 * One row of the multi-select
 * @param {FieldOption} option - Choice drawn
 * @param {OptionMarkKind} [mark] - Glyph beside it
 * @param {boolean} isSelected - Currently picked
 * @param {boolean} [isBlocked] - Cannot be picked
 * @param {MultiSelectOptionProps['onToggle']} onToggle - Pick handler
 * @return {JSX.Element}
 */

export const MultiSelectOption = ({
  option,
  mark,
  isSelected,
  isBlocked,
  onToggle,
}: MultiSelectOptionProps) => (
  <button
    type="button"
    role="option"
    aria-selected={isSelected}
    aria-disabled={isBlocked || undefined}
    onClick={(event: MouseEvent<HTMLButtonElement>) =>
      onToggle(option, { x: event.clientX, y: event.clientY })
    }
    className={cn(
      SELECT_MENU_STYLES.option,
      SELECT_MENU_SIZES.block.option,
      isSelected && SELECT_MENU_STYLES.optionSelected,
      isBlocked && 'cursor-not-allowed opacity-40'
    )}
  >
    <OptionLead option={option} mark={mark} isSelected={isSelected} />
    <span className={SELECT_MENU_STYLES.optionLabel}>{option.label}</span>
    {option.maturity && <MaturityTag maturity={option.maturity} interactive={false} compact />}
  </button>
)
