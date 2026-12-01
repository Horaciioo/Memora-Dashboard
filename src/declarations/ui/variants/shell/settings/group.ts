/**
 * Rows, notes and previews inside a settings group
 * @type {Record<string, string>}
 */

export const SETTINGS_GROUP = {
  tile: 'flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--gradient-soft)] text-[var(--color-ink)]',
  tileGlyph: 'size-5',
  text: 'flex min-w-0 flex-1 basis-56 flex-col gap-0.5',
  name: 'text-sm font-semibold',
  description: 'text-xs leading-snug text-[var(--color-ink-subtle)]',
  control: 'shrink-0',
  footer: 'flex flex-wrap items-center justify-between gap-3 pt-2',
  // Preview of a cards setting: a frame, a card, a box
  previewFrame:
    'h-10 w-full rounded-[var(--radius-md)] bg-[image:var(--gradient-page)] border border-[var(--color-border)]',
  previewRadius:
    'h-10 w-full rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-surface-raised)]',
  previewGround:
    'flex h-10 w-full items-center justify-center rounded-[var(--radius-md)] bg-[image:var(--gradient-soft)] p-1.5',
  previewCard: 'h-full w-3/4 rounded-[var(--radius-sm)] border border-[var(--color-border)]',
} as const
