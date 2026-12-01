import {
  PROPERTY_SPACING,
  PROPERTY_LABEL,
} from '@/declarations/ui/variants/controls/fields/property'

/**
 * Field styles shared by every input
 * @type {Record<string, string>}
 */

export const FIELD_STYLES = {
  wrapper: `field-box flex min-w-0 flex-col ${PROPERTY_SPACING.within}`,
  label: PROPERTY_LABEL,
  labelRow: 'flex flex-wrap items-center gap-1.5',
  control:
    'min-h-11 w-full rounded-[var(--radius-md)] border border-[var(--color-field-border)] bg-[var(--color-field)] px-3.5 py-2 text-sm text-[var(--color-on-field)] caret-[var(--color-ink-accent)] transition-colors placeholder:text-[var(--color-on-field-subtle)] hover:border-[var(--color-field-border-strong)] disabled:opacity-60',
  invalid: 'border-[var(--color-danger)]',
  hint: 'text-xs text-[var(--color-ink-subtle)]',
  error: 'flex items-center gap-1 text-xs text-[var(--color-danger)]',
  notice: 'flex items-center gap-1 text-xs font-medium text-[var(--color-caution)]',
  required: 'text-[var(--color-ink-accent)]',
  textarea: 'min-h-28 resize-y leading-relaxed',
  // Control sharing its line with the glyph picker
  row: 'flex min-w-0 items-center gap-2',
  rowControl: 'min-w-0 flex-1',
  // Glyph picker sits inside the box, at its far end
  glyphInside: 'relative [&_input]:pr-12',
  glyphSeat:
    'absolute top-1/2 right-1.5 -translate-y-1/2 [&_button]:h-8 [&_button]:w-8 [&_button]:border-0 [&_button]:bg-transparent [&_button]:shadow-none',
  // Static prefix welded to the left of a control
  prefixRow:
    'flex min-w-0 items-stretch rounded-[var(--radius-md)] border border-[var(--color-field-border)] bg-[var(--color-field)] transition-colors focus-within:border-[var(--color-field-border-strong)]',
  prefixRowInvalid: 'border-[var(--color-danger)]',
  // Locked link start
  prefix:
    'flex shrink-0 items-center rounded-l-[calc(var(--radius-md)-1px)] border-r border-[var(--color-field-border)] bg-[var(--color-surface-sunken)] px-3 font-[family-name:var(--font-mono)] text-xs text-[var(--color-ink-subtle)] select-none',
  prefixControl:
    'min-w-0 flex-1 rounded-none rounded-r-[var(--radius-md)] border-0 bg-transparent pl-3 text-[var(--color-on-field)]',
} as const
