import { PICK_RING } from '@/declarations/ui/variants/data/tables/selection'

/**
 * Kanban board styles
 * @type {Record<string, string>}
 */

export const BOARD_STYLES = {
  scroller: 'flex flex-col gap-3 md:flex-row md:gap-4 md:overflow-x-auto md:pb-2',
  columnShown: 'flex',
  column:
    'w-full shrink-0 flex-col gap-2 md:max-w-96 md:min-w-40 md:flex-1 md:basis-0 md:shrink rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface p-2.5',
  columnArchived: 'opacity-60',
  // Column glass tinted by its classic colour
  columnTint:
    'accent-tint accent-border border bg-clip-padding shadow-[inset_0_1px_0_var(--glass-line),var(--shadow-md)]',
  columnHead: 'flex items-center justify-between gap-2 px-2 py-1.5',
  // Folds the lane on a phone
  columnToggle:
    'flex min-h-11 w-full items-center justify-between gap-2 text-left md:min-h-0 md:cursor-default',
  columnChevron: 'size-4 shrink-0 text-[var(--color-ink-subtle)] transition-transform md:hidden',
  columnTitle: 'text-sm font-bold tracking-wide text-[var(--color-ink)] uppercase',
  columnCount: 'ml-1.5 text-xs font-normal tracking-normal text-[var(--color-ink-subtle)] italic',
  count:
    'rounded-[var(--radius-sm)] bg-[var(--color-surface-raised)] px-2 py-0.5 text-xs text-[var(--color-ink-subtle)]',
  body: 'flex min-h-24 flex-col gap-2 rounded-[var(--radius-md)] p-1',
  card: 'group flex cursor-pointer flex-col gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] p-3.5 shadow-[var(--shadow-sm)] transition-[box-shadow,transform] hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] md:cursor-grab md:active:cursor-grabbing motion-reduce:transition-none motion-reduce:hover:translate-y-0',
  // Card sits lighter than its column so the two glass layers do not muddy
  cardGlass: 'bg-[var(--color-surface-raised)]/70',
  cardTint: 'accent-border bg-[var(--color-surface-raised)]/70',
  cardTitle: 'text-body leading-snug font-bold',
  // Where a card comes from, under a divider
  cardOrigin: 'border-t border-[var(--color-border)] pt-2 text-xs text-[var(--color-ink-subtle)]',
  // Glyph flowing before a title
  cardGlyph: 'mr-1.5',
  cardSelected: PICK_RING,
  // Rectangle drawn over empty space
  marquee:
    'pointer-events-none fixed z-50 rounded-[var(--radius-sm)] border border-[var(--color-pick)] bg-[var(--color-pick)]/15',
} as const
