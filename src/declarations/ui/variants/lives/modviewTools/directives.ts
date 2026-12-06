/**
 * Directives panel & bubble
 * @type {Record<string, string>}
 */

export const MODVIEW_DIRECTIVES = {
  box: 'flex max-h-[calc(55dvh-5rem)] min-h-40 flex-col gap-2 p-2',
  list: 'flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto',
  item: 'rounded-[var(--radius-md)] bg-[color-mix(in_srgb,var(--color-ink)_8%,transparent)] px-3 py-2 text-[0.8125rem] leading-snug break-words whitespace-pre-wrap',
  empty: 'px-3 py-4 text-center text-xs text-[var(--color-ink-subtle)]',
  add: 'w-full',
  composer: 'flex flex-col gap-2',
  field:
    'block max-h-40 min-h-20 w-full resize-none rounded-[var(--radius-md)] bg-[color-mix(in_srgb,var(--color-ink)_8%,transparent)] px-3 py-2 text-[0.8125rem] placeholder:text-[var(--color-ink-subtle)] focus:outline-none',
  actions: 'flex justify-end gap-2',
  // Bubble pointing at the glyph
  bubble:
    'popover-enter glass-panel absolute left-full z-[60] ml-4 flex w-64 flex-col gap-1 rounded-[var(--radius-lg)] border border-[var(--color-border)] p-3 text-left text-sm shadow-[var(--shadow-lg)] before:absolute before:top-3 before:-left-1.5 before:size-3 before:rotate-45 before:border-b before:border-l before:border-[var(--color-border)] before:bg-[inherit] before:content-[""]',
  bubbleHead: 'flex items-center justify-between gap-2',
  bubbleTitle: 'text-xs font-bold text-[var(--color-ink-accent)]',
  bubbleClose:
    'grid size-5 cursor-pointer place-items-center rounded-full text-[var(--color-ink-subtle)] hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  bubbleCloseIcon: 'size-3.5',
  bubbleBody: 'flex flex-col gap-0.5 break-words whitespace-pre-wrap',
} as const
