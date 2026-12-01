import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Announcement drawer of a session
 * @type {Record<string, string>}
 */

export const ANNOUNCEMENT_DRAWER = {
  split: 'grid grid-cols-1 gap-6 md:grid-cols-2',
  column: 'flex min-w-0 flex-col gap-3',
  head: 'flex min-h-9 items-center justify-between gap-3',
  label: PROPERTY_LABEL,
  // Same height as the preview beside it
  editor: 'min-h-80 flex-1 resize-none',
  preview:
    'flex min-h-80 flex-1 flex-col gap-3 overflow-hidden rounded-[var(--radius-lg)] bg-[var(--discord-background)] pb-3',
  picture: 'mx-4 overflow-hidden rounded-[var(--radius-md)]',
  actions: 'flex flex-wrap gap-3',
  newBlock: 'mt-6 flex flex-col gap-3',
  hint: 'text-sm text-[var(--color-ink-subtle)]',
  newRow: 'grid grid-cols-1 items-center gap-3 md:grid-cols-[auto_1fr_12rem_auto]',
  newToken: 'font-mono text-xs text-[var(--color-ink-subtle)]',
} as const
