'use client'

import { LEFT_SIDEBAR } from '@/declarations/ui/blocks'
import { cn } from '@/utils/classnames'

export interface RailSwitchProps<TValue extends string> {
  options: readonly { value: TValue; label: string }[]
  value: TValue
  onChange: (value: TValue) => void
  // Names the group for assistive technology
  label: string
}

/**
 * Wide buttons of a rail, one pressed at a time
 * @param {RailSwitchProps<TValue>['options']} options - Buttons in order
 * @param {TValue} value - Choice in force
 * @param {(value: TValue) => void} onChange - Choice handler
 * @param {string} label - Accessible group name
 * @return {JSX.Element}
 */

export const RailSwitch = <TValue extends string>({
  options,
  value,
  onChange,
  label,
}: RailSwitchProps<TValue>) => (
  <div role="group" aria-label={label} className={LEFT_SIDEBAR.viewButtons}>
    {options.map((option) => (
      <button
        key={option.value}
        type="button"
        aria-pressed={option.value === value}
        onClick={() => onChange(option.value)}
        className={cn(
          LEFT_SIDEBAR.viewButton,
          option.value === value && LEFT_SIDEBAR.viewButtonActive
        )}
      >
        {option.label}
      </button>
    ))}
  </div>
)
