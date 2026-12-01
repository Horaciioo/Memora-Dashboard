import { FLOATING, FIELD } from '@/declarations/ui/variants/pages/shared'

/**
 * Block editor chrome
 * @type {Record<string, string>}
 */

export const PAGE_EDITOR_UI = {
  // Room on the left for the handle
  frame: 'relative w-full text-body md:pl-14',
  formatActive: 'bg-[var(--color-hover)] text-[var(--color-ink)]',
  handle: 'absolute left-0 z-10 hidden items-center gap-0.5 pt-0.5 md:flex',
  handleButton:
    'flex size-6 cursor-pointer items-center justify-center rounded-[var(--radius-xs)] text-[var(--color-ink-subtle)] transition-colors duration-[var(--motion-duration-fast)] hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  handleGrip:
    'flex size-6 cursor-grab items-center justify-center rounded-[var(--radius-xs)] text-[var(--color-ink-subtle)] transition-colors duration-[var(--motion-duration-fast)] hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] active:cursor-grabbing',
  handleGlyph: 'size-4',
  mobileBar:
    'glass-panel fixed inset-x-0 z-[70] flex items-center gap-2 border-t border-[var(--color-border)] px-2 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] shadow-[var(--shadow-md)]',
  mobileTools: 'flex min-w-0 flex-1 items-center gap-1 overflow-x-auto',
  mobileButton:
    'flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-ink-subtle)] active:bg-[var(--color-hover)]',
  mobileGlyph: 'size-5',
  mobileDone:
    'min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold text-[var(--color-ink-accent)]',
  linkPopover: `${FLOATING} fixed z-[85] flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-1.5 p-3`,
  linkLabel: 'text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  linkInput: FIELD,
  linkError: 'text-xs text-[var(--color-danger)]',
} as const

/**
 * Custom blocks inside the document
 * @type {Record<string, string>}
 */

export const PAGE_BLOCK_STYLES = {
  callout:
    'my-1 flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-sunken)] px-4 py-3',
  calloutIcon: 'shrink-0 cursor-pointer text-xl leading-7 select-none disabled:cursor-default',
  calloutBody: 'min-w-0 flex-1',
  subpage: 'my-0.5',
  subpageLink:
    'inline-flex max-w-full items-center gap-2 rounded-[var(--radius-sm)] px-1.5 py-1 font-medium text-[var(--color-ink)] underline decoration-[var(--color-border-strong)] underline-offset-4 transition-colors hover:bg-[var(--color-hover)]',
  subpageEmoji: 'text-lg leading-none',
  subpageGlyph: 'size-5 shrink-0 text-[var(--color-ink-subtle)]',
  subpageTitle: 'truncate',
  subpageMissing: 'text-[var(--color-ink-subtle)] italic no-underline',
} as const
