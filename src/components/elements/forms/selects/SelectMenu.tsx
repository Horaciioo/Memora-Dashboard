'use client'

import { FloatingLayer } from '@/components/structures/overlays/FloatingLayer'
import Link from '@/components/elements/navigation/AppLink'
import { Fragment, useEffect, useId, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent } from 'react'
import { OptionLead } from '@/components/elements/forms/selects/OptionLead'
import { OptionMark } from '@/components/elements/forms/selects/OptionMark'
import { OptionTagWord } from '@/components/elements/forms/selects/OptionTagWord'
import { useAnchoredPanel } from '@/core/hooks/interaction/layout/overlay/useAnchoredPanel'
import { PICKER_COPY } from '@/declarations/ui/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import {
  SELECT_MENU_MARK_SIZES,
  SELECT_MENU_SIZES,
  SELECT_MENU_STYLES,
} from '@/declarations/ui/variants'
import type { SelectMenuSize } from '@/declarations/ui/variants'
import { useHints } from '@/managers/front-end'
import type { FieldAction, FieldOption, OptionMark as OptionMarkKind } from '@/types/content/forms'
import { cn } from '@/utils/classnames'
import { isTouchDevice } from '@/core/lib/ui/touch'

export interface SelectMenuProps {
  id?: string
  options: FieldOption[]
  value: string
  onChange: (value: string) => void
  // Names the control for assistive technology
  label: string
  // First entry of the list
  emptyLabel?: string
  // Glyph of the clearing entry
  emptyIcon?: string
  placeholder?: string
  mark?: OptionMarkKind
  // Trigger shows the glyph alone
  isMarkOnly?: boolean
  // Link pinned above the options
  action?: Omit<FieldAction, 'permission'>
  size?: SelectMenuSize
  // Panel opens upward
  opensUp?: boolean
  // Trigger drawn without the field box
  isBare?: boolean
  // Trigger wears the arcade field
  isPlay?: boolean
  disabled?: boolean
  invalid?: boolean
  describedBy?: string
  className?: string
}

// Narrowest the panel ever gets
const MIN_PANEL_WIDTH = 200

// Option count above which the panel gains its own filter field
const SEARCH_THRESHOLD = 8

/**
 * Drawn dropdown replacing the native select
 * @param {string} [id] - Identifier of the trigger
 * @param {FieldOption[]} options - Selectable options
 * @param {string} value - Selected value
 * @param {(value: string) => void} onChange - Selection handler
 * @param {string} label - Accessible name of the control
 * @param {string} [emptyLabel] - Label of the clearing entry
 * @param {string} [emptyIcon] - Glyph of the clearing entry
 * @param {string} [placeholder] - Text shown while nothing is chosen
 * @param {OptionMarkKind} [mark] - Glyph drawn beside every option
 * @param {boolean} [isMarkOnly] - Trigger shows the glyph alone
 * @param {FieldAction} [action] - Link above the options
 * @param {SelectMenuSize} [size] - Size token
 * @param {boolean} [opensUp] - Panel opens upward
 * @param {boolean} [isBare] - Trigger without the field box
 * @param {boolean} [isPlay] - Trigger in the arcade field
 * @param {boolean} [disabled] - Blocks the control
 * @param {boolean} [invalid] - Paints the rejection border
 * @param {string} [describedBy] - Identifier of the message describing the control
 * @param {string} [className] - Extra classes merged onto the trigger
 * @return {JSX.Element}
 */

export const SelectMenu = ({
  id,
  options,
  value,
  onChange,
  label,
  emptyLabel,
  emptyIcon,
  placeholder,
  mark,
  isMarkOnly,
  action,
  size = 'block',
  opensUp,
  isBare,
  isPlay,
  disabled,
  invalid,
  describedBy,
  className,
}: SelectMenuProps) => {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const listId = useId()
  const activeRef = useRef<HTMLButtonElement | null>(null)

  const { isOpen, setOpen, close, triggerRef, panelRef } = useAnchoredPanel({
    matchTriggerWidth: true,
    minWidth: MIN_PANEL_WIDTH,
    prefersAbove: opensUp,
  })

  const { showHint } = useHints()

  const markSize = SELECT_MENU_MARK_SIZES[size]
  const ChevronIcon = ICONS.expand

  const selected = options.find((option) => option.value === value) ?? null
  const hasSearch = options.length > SEARCH_THRESHOLD

  // The clearing entry rides in the same list
  const entries = useMemo(() => {
    const term = query.trim().toLowerCase()
    const matching = term
      ? options.filter((option) => option.label.toLowerCase().includes(term))
      : options

    return emptyLabel !== undefined
      ? [{ value: '', label: emptyLabel, icon: emptyIcon } satisfies FieldOption, ...matching]
      : matching
  }, [options, query, emptyLabel, emptyIcon])

  // Reopening always lands on the current choice
  const open = () => {
    if (disabled) return

    const index = entries.findIndex((entry) => entry.value === value)
    setQuery('')
    setActiveIndex(index < 0 ? 0 : index)
    setOpen(true)
  }

  const choose = (next: string) => {
    onChange(next)
    close()
  }

  // An unselectable option still explains itself
  const explainDisabled = (entry: FieldOption, origin: { x: number; y: number }) => {
    if (entry.hint) showHint(entry.hint, origin, ICONS.blocked)
  }

  // Keys are read on the panel
  useEffect(() => {
    if (!isOpen || hasSearch) return

    panelRef.current?.focus()
  }, [isOpen, hasSearch, panelRef])

  // Walking the list with the keyboard scrolls it along
  useEffect(() => {
    if (!isOpen) return

    activeRef.current?.scrollIntoView({ block: 'nearest' })
  }, [isOpen, activeIndex])

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' && entries[activeIndex]) {
      event.preventDefault()

      const entry = entries[activeIndex]
      if (entry.disabled) {
        const rect = activeRef.current?.getBoundingClientRect()
        if (rect) explainDisabled(entry, { x: rect.left + rect.width / 2, y: rect.top })
        return
      }

      choose(entry.value)
      return
    }

    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return

    // Walking past either end wraps around rather than sticking
    event.preventDefault()
    setActiveIndex((current) => {
      const step = event.key === 'ArrowDown' ? 1 : -1

      return (current + step + entries.length) % Math.max(entries.length, 1)
    })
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
      aria-label={isMarkOnly && selected ? `${label} : ${selected.label}` : label}
      title={isMarkOnly ? selected?.label : undefined}
      aria-describedby={describedBy}
      aria-invalid={invalid || undefined}
      onClick={() => (isOpen ? setOpen(false) : open())}
      onKeyDown={(event) => {
        if (!isOpen && (event.key === 'ArrowDown' || event.key === 'Enter')) {
          event.preventDefault()
          open()
        }
      }}
      className={cn(
        isPlay
          ? SELECT_MENU_STYLES.triggerPlay
          : [
              isBare ? SELECT_MENU_STYLES.triggerBare : SELECT_MENU_STYLES.trigger,
              SELECT_MENU_SIZES[size].trigger,
            ],
        invalid && SELECT_MENU_STYLES.invalid,
        className
      )}
    >
      <span className={SELECT_MENU_STYLES.value}>
        {selected ? (
          <>
            {mark && <OptionMark mark={mark} option={selected} size={markSize} />}
            {!isMarkOnly && (
              <span className={SELECT_MENU_STYLES.optionLabel}>{selected.label}</span>
            )}
            {!isMarkOnly && selected.tag && <OptionTagWord tag={selected.tag} />}
          </>
        ) : (
          <span
            className={isPlay ? SELECT_MENU_STYLES.placeholderPlay : SELECT_MENU_STYLES.placeholder}
          >
            {placeholder ?? emptyLabel ?? PICKER_COPY.choose}
          </span>
        )}
      </span>
      <ChevronIcon
        className={cn(
          SELECT_MENU_STYLES.chevron,
          isPlay && SELECT_MENU_STYLES.chevronPlay,
          isOpen && SELECT_MENU_STYLES.chevronOpen
        )}
        aria-hidden="true"
      />
    </button>
  )

  return (
    <>
      {trigger}

      {isOpen && (
        <FloatingLayer>
          <div className={SELECT_MENU_STYLES.scrim} role="presentation" onMouseDown={close} />
          <div
            ref={panelRef}
            id={listId}
            role="listbox"
            aria-label={label}
            tabIndex={-1}
            className={SELECT_MENU_STYLES.panel}
            onKeyDown={onKeyDown}
          >
            {hasSearch && (
              <input
                autoFocus={!isTouchDevice()}
                value={query}
                placeholder={PICKER_COPY.searchOption}
                aria-label={PICKER_COPY.searchOption}
                className={SELECT_MENU_STYLES.search}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setActiveIndex(0)
                }}
              />
            )}
            {action && (
              <>
                <Link href={action.href} onClick={close} className={SELECT_MENU_STYLES.action}>
                  <ActionIcon action={action} />
                  {action.label}
                </Link>
                <div className={SELECT_MENU_STYLES.divider} aria-hidden="true" />
              </>
            )}
            <div className={SELECT_MENU_STYLES.list}>
              {entries.length === 0 && (
                <p className={SELECT_MENU_STYLES.empty}>{PICKER_COPY.noOption}</p>
              )}
              {entries.map((entry, index) => {
                const isSelected = entry.value === value
                const isClearing = emptyLabel !== undefined && index === 0

                // Heading on each new category
                const heading =
                  entry.group && entry.group !== entries[index - 1]?.group ? entry.group : null

                return (
                  <Fragment key={entry.value}>
                    {heading && (
                      <p className={SELECT_MENU_STYLES.group} role="presentation">
                        {heading}
                      </p>
                    )}
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={entry.disabled || undefined}
                      title={entry.disabled ? entry.hint : undefined}
                      ref={index === activeIndex ? activeRef : undefined}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={(event: MouseEvent<HTMLButtonElement>) =>
                        entry.disabled
                          ? explainDisabled(entry, { x: event.clientX, y: event.clientY })
                          : choose(entry.value)
                      }
                      className={cn(
                        SELECT_MENU_STYLES.option,
                        SELECT_MENU_SIZES[size].option,
                        index === activeIndex && SELECT_MENU_STYLES.optionActive,
                        isSelected && SELECT_MENU_STYLES.optionSelected,
                        entry.disabled && SELECT_MENU_STYLES.optionDisabled
                      )}
                    >
                      <OptionLead
                        option={entry}
                        mark={mark}
                        isSelected={isSelected}
                        size={markSize}
                      />
                      <span className={SELECT_MENU_STYLES.optionLabel}>{entry.label}</span>
                      {entry.tag && <OptionTagWord tag={entry.tag} />}
                    </button>
                    {isClearing && entries.length > 1 && (
                      <div className={SELECT_MENU_STYLES.divider} aria-hidden="true" />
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

/**
 * Glyph of the pinned link
 * @param {Object} props - Link
 * @param {Omit<FieldAction, 'permission'>} props.action - Pinned link
 * @return {JSX.Element}
 */

const ActionIcon = ({ action }: { action: Omit<FieldAction, 'permission'> }) => {
  const Icon = ICONS[action.icon]

  return <Icon className={SELECT_MENU_STYLES.actionIcon} aria-hidden="true" />
}
