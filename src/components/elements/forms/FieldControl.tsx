'use client'

import { ScaleInput } from '@/components/elements/forms/inputs/ScaleInput'
import { FORM_SETTINGS } from '@/declarations/configurations/settings'
import { ColourField } from '@/components/elements/forms/pickers/ColourField'
import { DatePicker } from '@/components/elements/forms/date'
import { DiscordComposer } from '@/components/elements/forms/DiscordComposer'
import { EmojiPicker } from '@/components/elements/forms/pickers/EmojiPicker'
import { FileInput } from '@/components/elements/forms/inputs/FileInput'
import { Input } from '@/components/elements/forms/inputs/Input'
import { MarkdownEditor } from '@/components/elements/forms/MarkdownEditor'
import { ChoiceList } from '@/components/elements/forms/selects/ChoiceList'
import { MultiSelect } from '@/components/elements/forms/selects/MultiSelect'
import { SelectMenu } from '@/components/elements/forms/selects/SelectMenu'
import { TagsInput } from '@/components/elements/forms/selects/TagsInput'
import { toWallText } from '@/core/lib/forms/values'
import { Textarea } from '@/components/elements/forms/inputs/Textarea'
import { ACTION_COPY } from '@/declarations/ui/copy'
import { FIELD_STYLES } from '@/declarations/ui/variants'
import { useAuthContext } from '@/managers/infrastructure/Security/AuthManager'
import type { StorageBucket } from '@/types/system/storage'
import type { FieldDefinition, FieldValue } from '@/types/content/forms'
import { cn } from '@/utils/classnames'
import { isWallClock, wallToInstant } from '@/utils/format/time/zone'

export interface FieldControlProps {
  id: string
  field: FieldDefinition
  value: FieldValue
  onChange: (value: FieldValue) => void
  disabled?: boolean
  invalid?: boolean
  describedBy?: string
  // Long text keeps the size of its read text
  inline?: boolean
  // Earliest moment a date field accepts, as a wall clock
  min?: string
  // Hour locked off, the day alone counts
  hoursLocked?: boolean
}

// Bucket an image field lands in when its declaration stays silent
const DEFAULT_BUCKET: StorageBucket = 'files'

/**
 * Moment a picked wall clock stands for in the member's zone
 * @param {string} text - Picked day or wall clock
 * @return {string} - Moment, or the day untouched
 */

const toMoment = (text: string): string =>
  isWallClock(text) ? wallToInstant(text).toISOString() : text

/**
 * Field kinds rendered by the drawn calendar
 * @type {string[]}
 */

const DATE_KINDS = ['date', 'datetime']

/**
 * Field kinds rendered by a single native input
 * @type {string[]}
 */

const SIMPLE_KINDS = ['text', 'number', 'url', 'discord', 'time']

/**
 * Native input type per field kind
 * @type {Record<string, string>}
 */

const INPUT_TYPES: Record<string, string> = {
  text: 'text',
  number: 'number',
  url: 'url',
  discord: 'text',
  time: 'time',
}

/**
 * Control matching a field's kind
 * @param {string} id - Identifier of the control
 * @param {FieldDefinition} field - Field declaration
 * @param {FieldValue} value - Current value
 * @param {(value: FieldValue) => void} onChange - Value handler
 * @param {boolean} [disabled] - Blocks the control
 * @param {boolean} [invalid] - Paints the rejection border
 * @param {string} [describedBy] - Identifier of the message describing the control
 * @param {boolean} [inline] - Bare long text
 * @param {string} [min] - Earliest moment a date field accepts
 * @param {boolean} [hoursLocked] - Hour of a date field frozen
 * @return {JSX.Element | null}
 */

export const FieldControl = ({
  id,
  field,
  value,
  onChange,
  disabled,
  invalid,
  describedBy,
  inline,
  min,
  hoursLocked,
}: FieldControlProps) => {
  const { can } = useAuthContext()

  // Visible list instead of a menu
  if (field.presentation === 'list' && (field.kind === 'select' || field.kind === 'multiselect')) {
    return (
      <ChoiceList
        id={id}
        label={field.label}
        options={field.options ?? []}
        value={Array.isArray(value) ? value : typeof value === 'string' && value ? [value] : []}
        multiple={field.kind === 'multiselect'}
        maxItems={field.maxItems}
        disabled={disabled || field.readOnly}
        invalid={invalid}
        describedBy={describedBy}
        onChange={(next) => onChange(field.kind === 'multiselect' ? next : (next[0] ?? null))}
      />
    )
  }

  if (field.kind === 'select') {
    return (
      <SelectMenu
        id={id}
        label={field.label}
        options={field.options ?? []}
        value={typeof value === 'string' ? value : ''}
        emptyLabel={ACTION_COPY.none}
        mark={field.mark}
        action={field.action && can(field.action.permission) ? field.action : undefined}
        disabled={disabled || field.readOnly}
        invalid={invalid}
        describedBy={describedBy}
        onChange={(next) => onChange(next === '' ? null : next)}
      />
    )
  }

  if (field.kind === 'scale') {
    return (
      <ScaleInput
        id={id}
        label={field.label}
        value={typeof value === 'number' ? value : null}
        min={field.min ?? FORM_SETTINGS.scaleMin}
        max={field.max ?? FORM_SETTINGS.scaleMax}
        step={field.step}
        lowLabel={field.scaleLabels?.[0]}
        highLabel={field.scaleLabels?.[1]}
        disabled={disabled || field.readOnly}
        onChange={onChange}
      />
    )
  }

  if (field.kind === 'daterange') {
    return (
      <DatePicker
        id={id}
        range
        startsTimed={field.withTime}
        dayOnly={field.dayOnly}
        defaultTimes={field.defaultTimes}
        label={field.label}
        value={Array.isArray(value) ? value.map(toWallText) : []}
        disabled={disabled || field.readOnly}
        invalid={invalid}
        describedBy={describedBy}
        onChange={(next) =>
          onChange(Array.isArray(next) && next.length === 2 ? next.map(toMoment) : null)
        }
      />
    )
  }

  if (DATE_KINDS.includes(field.kind)) {
    return (
      <DatePicker
        id={id}
        label={field.label}
        value={typeof value === 'string' ? toWallText(value) : ''}
        min={min}
        hoursLocked={hoursLocked}
        withTime={field.kind === 'datetime'}
        startsTimed={field.withTime}
        dayOnly={field.dayOnly}
        defaultTimes={field.defaultTimes}
        startYear={field.startYear}
        disabled={disabled || field.readOnly}
        invalid={invalid}
        describedBy={describedBy}
        onChange={(next) =>
          onChange(typeof next === 'string' && next !== '' ? toMoment(next) : null)
        }
      />
    )
  }

  if (field.kind === 'multiselect') {
    return (
      <MultiSelect
        id={id}
        label={field.label}
        options={field.options ?? []}
        value={Array.isArray(value) ? value : []}
        maxItems={field.maxItems}
        mark={field.mark}
        emptyLabel={field.placeholder ?? ACTION_COPY.none}
        disabled={disabled || field.readOnly}
        invalid={invalid}
        describedBy={describedBy}
        onChange={onChange}
      />
    )
  }

  if (field.kind === 'tags') {
    return (
      <TagsInput
        id={id}
        value={Array.isArray(value) ? value : []}
        maxItems={field.maxItems}
        placeholder={field.placeholder}
        invalid={invalid}
        onChange={onChange}
      />
    )
  }

  if (field.kind === 'textarea') {
    return (
      <Textarea
        id={id}
        value={typeof value === 'string' ? value : ''}
        maxLength={field.maxLength}
        placeholder={field.placeholder}
        disabled={disabled || field.readOnly}
        invalid={invalid}
        aria-describedby={describedBy}
        onChange={(event) => onChange(event.target.value)}
      />
    )
  }

  if (field.kind === 'colour') {
    return (
      <ColourField
        id={id}
        label={field.label}
        value={typeof value === 'string' ? value : ''}
        disabled={disabled || field.readOnly}
        invalid={invalid}
        describedBy={describedBy}
        onChange={onChange}
      />
    )
  }

  if (field.kind === 'emoji') {
    return (
      <EmojiPicker
        id={id}
        label={field.label}
        value={typeof value === 'string' ? value : ''}
        disabled={disabled || field.readOnly}
        invalid={invalid}
        describedBy={describedBy}
        onChange={onChange}
      />
    )
  }

  if (field.kind === 'image') {
    return (
      <FileInput
        id={id}
        value={typeof value === 'string' ? value : null}
        bucket={field.bucket ?? DEFAULT_BUCKET}
        disabled={disabled || field.readOnly}
        invalid={invalid}
        onChange={onChange}
      />
    )
  }

  if (field.kind === 'announcement') {
    return (
      <DiscordComposer
        id={id}
        value={typeof value === 'string' ? value : ''}
        options={field.options ?? []}
        maxLength={field.maxLength}
        disabled={disabled || field.readOnly}
        onChange={onChange}
      />
    )
  }

  if (field.kind === 'markdown') {
    return (
      <MarkdownEditor
        id={id}
        value={typeof value === 'string' ? value : ''}
        maxLength={field.maxLength}
        placeholder={field.placeholder}
        invalid={invalid}
        inline={inline}
        onChange={onChange}
      />
    )
  }

  if (!SIMPLE_KINDS.includes(field.kind)) return null

  const input = (
    <Input
      id={id}
      type={INPUT_TYPES[field.kind]}
      value={value === null || value === undefined ? '' : String(value)}
      min={field.min}
      max={field.max}
      step={field.step}
      maxLength={field.maxLength}
      placeholder={field.placeholder}
      disabled={disabled || field.readOnly}
      invalid={invalid && !field.prefix}
      className={field.prefix ? FIELD_STYLES.prefixControl : undefined}
      aria-describedby={describedBy}
      onChange={(event) => {
        const next = event.target.value

        // Numbers land as numbers so the parser never re-reads a string
        if (field.kind === 'number') {
          onChange(next === '' ? null : Number(next))
          return
        }

        onChange(next === '' ? null : next)
      }}
    />
  )

  if (!field.prefix) return input

  // The prefix is drawn
  return (
    <div className={cn(FIELD_STYLES.prefixRow, invalid && FIELD_STYLES.prefixRowInvalid)}>
      <span className={FIELD_STYLES.prefix} aria-hidden="true">
        {field.prefix}
      </span>
      {input}
    </div>
  )
}
