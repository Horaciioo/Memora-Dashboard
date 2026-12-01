import { FLOATING, FIELD } from '@/declarations/ui/variants/pages/shared'

/**
 * Share popover
 * @type {Record<string, string>}
 */

export const SHARE_PANEL_STYLES = {
  panel: `${FLOATING} popover-enter fixed inset-x-4 top-20 z-[60] flex max-h-[80dvh] flex-col gap-2 overflow-y-auto p-3 text-sm md:absolute md:inset-x-auto md:top-[calc(100%+0.5rem)] md:right-0 md:w-[26rem]`,
  invite: 'relative',
  inviteInput: FIELD,
  suggestions:
    'mt-1 flex max-h-64 flex-col gap-0.5 overflow-y-auto rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-1',
  suggestion:
    'flex min-h-10 items-center gap-2 rounded-[var(--radius-sm)] px-2 text-left hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  group:
    'px-2 pt-1.5 pb-0.5 text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  empty: 'px-2 py-2 text-[var(--color-ink-subtle)] italic',
  section: 'px-1 pt-2 text-micro font-bold tracking-wide text-[var(--color-ink)] uppercase',
  list: 'flex flex-col gap-0.5',
  row: 'flex min-h-11 items-center gap-2.5 rounded-[var(--radius-sm)] px-1',
  rowTile:
    'flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-sunken)]',
  rowGlyph: 'size-4 shrink-0 text-[var(--color-ink-subtle)]',
  rowText: 'flex min-w-0 flex-1 flex-col',
  name: 'truncate font-medium text-[var(--color-ink)]',
  hint: 'truncate text-xs text-[var(--color-ink-subtle)]',
  fixed: 'shrink-0 text-xs text-[var(--color-ink-subtle)]',
  link: 'shrink-0 text-xs font-semibold text-[var(--color-ink-accent)] underline-offset-2 hover:underline',
  level:
    'min-h-9 shrink-0 cursor-pointer rounded-[var(--radius-sm)] border-0 bg-transparent px-1.5 text-xs font-medium text-[var(--color-ink-subtle)] hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] disabled:cursor-default',
  inherit: 'flex flex-col gap-1 border-t border-[var(--color-border)] pt-2',
  footer: 'border-t border-[var(--color-border)] px-1 pt-2 text-xs text-[var(--color-ink-subtle)]',
  matrix: 'rounded-[var(--radius-md)] px-1',
  matrixSummary:
    'cursor-pointer py-1.5 text-xs font-semibold text-[var(--color-ink-subtle)] hover:text-[var(--color-ink)]',
  matrixTable: 'w-full border-collapse text-xs',
  matrixHead: 'px-1 pb-1 text-center font-semibold text-[var(--color-ink-subtle)]',
  matrixRow: 'py-1 pr-2 text-left font-medium text-[var(--color-ink)]',
  matrixCell: 'border-t border-[var(--color-border)] py-1 text-center',
  matrixCheck: 'mx-auto size-4 text-[var(--color-ink)]',
} as const
