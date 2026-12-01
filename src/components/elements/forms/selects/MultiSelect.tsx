'use client'

import { FloatingLayer } from '@/components/structures/overlays/FloatingLayer'
import { Fragment, useId, useMemo, useState } from 'react'
import type { MouseEvent } from 'react'
import { OptionLead } from '@/components/elements/forms/selects/OptionLead'
import { OptionMark } from '@/components/elements/forms/selects/OptionMark'
import { useAnchoredPanel } from '@/core/hooks/interaction/layout/overlay/useAnchoredPanel'
import { ACTION_COPY, PICKER_COPY } from '@/declarations/ui/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { EMPTY_VALUE, SELECT_MENU_SIZES, SELECT_MENU_STYLES } from '@/declarations/ui/variants'
import { useHints } from '@/managers/front-end'
import type { FieldOption, OptionMark as OptionMarkKind } from '@/types/content/forms'
import { cn } from '@/utils/classnames'
import { isTouchDevice } from '@/core/lib/ui/touch'

export interface MultiSelectProps {
  id: string
  options: FieldOption[]
  value: string[]
  onChange: (value: string[]) => void
  // Names the control for assistive technology
  label: string
  // Shown while nothing is chosen
  emptyLabel: string
  mark?: OptionMarkKind
  maxItems?: number
  disabled?: boolean
  invalid?: boolean
  describedBy?: string
}

// Entry emptying the selection
const CLEARING_OPTION: FieldOption = { value: '', label: ACTION_COPY.none }

// Narrowest the panel ever gets
const MIN_PANEL_WIDTH = 200

// Option count above which the panel gains its own filter field
const SEARCH_THRESHOLD = 8

/**
 * Collapsed multi-select — its trigger carries the chosen entries as tags
 * @param {string} id - Identifier of the trigger
 * @param {FieldOption[]} options - Selectable options
 * @param {string[]} value - Selected values
 * @param {(value: string[]) => void} onChange - Selection handler
 * @param {string} label - Accessible name of the control
 * @param {string} emptyLabel - Placeholder and empty-options text
 * @param {OptionMarkKind} [mark] - Glyph drawn beside every option
 * @param {number} [maxItems] - Most entries allowed
 * @param {boolean} [disabled] - Blocks the control
 * @param {boolean} [invalid] - Paints the rejection border
 * @param {string} [describedBy] - Identifier of the message describing the control
 * @return {JSX.Element}
 */

export const MultiSelect = ({
  id,
  options,
  value,
  onChange,
  label,
  emptyLabel,
  mark,
  maxItems,
  disabled,
  invalid,
  describedBy,
}: MultiSelectProps) => {
  const [query, setQuery] = useState('')
  const listId = useId()
  const { isOpen, setOpen, open, close, triggerRef, panelRef } = useAnchoredPanel({
    matchTriggerWidth: true,
    minWidth: MIN_PANEL_WIDTH,
  })
  const { showHint } = useHints()

  const ChevronIcon = ICONS.expand

  const hasSearch = options.length > SEARCH_THRESHOLD
  const selected = options.filter((option) => value.includes(option.value))
  const atLimit = maxItems !== undefined && value.length >= maxItems

  const matching = useMemo(() => {
    const term = query.trim().toLowerCase()

    return term ? options.filter((option) => option.label.toLowerCase().includes(term)) : options
  }, [options, query])

  const openPanel = () => {
    if (disabled) return

    setQuery('')
    open()
  }

  // Toggle an option
  const toggle = (option: FieldOption, origin: { x: number; y: number }) => {
    if (option.disabled) {
      if (option.hint) showHint(option.hint, origin, ICONS.blocked)
      return
    }

    if (value.includes(option.value)) {
      onChange(value.filter((entry) => entry !== option.value))
      return
    }

    if (atLimit) return

    onChange([...value, option.value])
  }

  if (options.length === 0) {
    return <p className={cn('text-sm', EMPTY_VALUE)}>{emptyLabel}</p>
  }

  const trigger = (
    <button
      id={id}
      ref={triggerRef}
      type="button"
      role="combobox"
      disabled={disabled}
      aria-haspopup="listbox"
      aria-controls={listId}
      aria-expanded={isOpen}
      aria-label={label}
      aria-describedby={describedBy}
      aria-invalid={invalid || undefined}
      onClick={() => (isOpen ? setOpen(false) : openPanel())}
      className={cn(
        SELECT_MENU_STYLES.trigger,
        SELECT_MENU_SIZES.block.trigger,
        invalid && SELECT_MENU_STYLES.invalid
      )}
    >
      {selected.length > 0 ? (
        <span className={SELECT_MENU_STYLES.tags}>
          {selected.map((option) => (
            <span key={option.value} className={SELECT_MENU_STYLES.entry}>
              {mark && <OptionMark mark={mark} option={option} />}
              {option.label}
            </span>
          ))}
        </span>
      ) : (
        <span className={SELECT_MENU_STYLES.placeholder}>{emptyLabel}</span>
      )}
      <ChevronIcon
        className={cn(SELECT_MENU_STYLES.chevron, isOpen && SELECT_MENU_STYLES.chevronOpen)}
        aria-hidden="true"
      />
    </button>
  )

  return (
    <>
      {trigger}

      {isOpen && (
        <FloatingLayer>
          <div className="fixed inset-0 z-[65]" role="presentation" onMouseDown={close} />
          <div
            ref={panelRef}
            id={listId}
            role="listbox"
            aria-multiselectable="true"
            aria-label={label}
            className={SELECT_MENU_STYLES.panel}
          >
            {hasSearch && (
              <input
                autoFocus={!isTouchDevice()}
                value={query}
                placeholder={PICKER_COPY.searchOption}
                aria-label={PICKER_COPY.searchOption}
                className={SELECT_MENU_STYLES.search}
                onChange={(event) => setQuery(event.target.value)}
              />
            )}
            <div className={SELECT_MENU_STYLES.list}>
              {matching.length === 0 && (
                <p className={SELECT_MENU_STYLES.empty}>{PICKER_COPY.noOption}</p>
              )}
              {query.trim() === '' && (
                <>
                  <button
                    type="button"
                    role="option"
                    aria-selected={value.length === 0}
                    onClick={() => onChange([])}
                    className={cn(
                      SELECT_MENU_STYLES.option,
                      SELECT_MENU_SIZES.block.option,
                      value.length === 0 && SELECT_MENU_STYLES.optionSelected
                    )}
                  >
                    <OptionLead
                      option={CLEARING_OPTION}
                      mark={mark}
                      isSelected={value.length === 0}
                    />
                    <span className={SELECT_MENU_STYLES.optionLabel}>{CLEARING_OPTION.label}</span>
                  </button>
                  <div className={SELECT_MENU_STYLES.divider} aria-hidden="true" />
                </>
              )}
              {matching.map((option, index) => {
                const isSelected = value.includes(option.value)
                const blocked = option.disabled || (atLimit && !isSelected)
                const heading =
                  option.group && option.group !== matching[index - 1]?.group ? option.group : null

                return (
                  <Fragment key={option.value}>
                    {heading && (
                      <p className={SELECT_MENU_STYLES.group} role="presentation">
                        {heading}
                      </p>
                    )}
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={blocked || undefined}
                      onClick={(event: MouseEvent<HTMLButtonElement>) =>
                        toggle(option, { x: event.clientX, y: event.clientY })
                      }
                      className={cn(
                        SELECT_MENU_STYLES.option,
                        SELECT_MENU_SIZES.block.option,
                        isSelected && SELECT_MENU_STYLES.optionSelected,
                        blocked && 'cursor-not-allowed opacity-40'
                      )}
                    >
                      <OptionLead option={option} mark={mark} isSelected={isSelected} />
                      <span className={SELECT_MENU_STYLES.optionLabel}>{option.label}</span>
                    </button>
                    {option.hasDividerAfter && (
                      <span className={SELECT_MENU_STYLES.divider} role="separator" />
                    )}
                  </Fragment>
                )
              })}
            </div>
          </div>
        </FloatingLayer>
      )}
    </>
  )
}
