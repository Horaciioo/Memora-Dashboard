/**
 * Drawer styles
 * @type {Record<string, string>}
 */

export const DRAWER_STYLES = {
  // Dims the page window only
  overlay:
    'overlay-enter fixed inset-0 z-[45] bg-[var(--color-scrim)] md:inset-y-3 md:right-3 md:left-[var(--shell-sidebar-w)] md:rounded-[var(--radius-xl)]',
  // Floating sheet rising from the bottom on mobile, side card from md
  panel:
    'drawer-enter fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 flex h-[var(--drawer-mobile-h)] flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] shadow-[var(--shadow-lg)] md:top-0 md:right-[var(--drawer-page-right)] md:bottom-0 md:left-auto md:my-auto md:h-[var(--drawer-page-h)] md:w-[var(--drawer-page-w)] md:rounded-[var(--radius-xl)]',
  // Wider footprint from md
  wide: 'md:w-[var(--drawer-page-wide-w)]',
  // Page of its own on a phone
  fullScreen:
    'max-md:inset-0 max-md:h-dvh max-md:rounded-none max-md:border-0 max-md:pt-[env(safe-area-inset-top)] max-md:pb-[env(safe-area-inset-bottom)]',
  // Form on the left, live result on the right, same width and height
  split:
    'flex min-h-full flex-col gap-6 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-x-8',
  // Tabs and the result switch share a line
  subheaderRow: 'flex items-center justify-between gap-3',
  subheaderTabs: 'min-w-0 flex-1',
  asideToggle:
    'min-h-11 shrink-0 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] px-3 text-xs font-semibold text-[var(--color-ink-subtle)] md:hidden',
  asideToggleOn: 'bg-[var(--color-brand-600)] text-[var(--color-on-brand)]',
  splitDivider: 'hidden w-px self-stretch bg-[var(--color-border)] md:block',
  // Section tabs under the header
  sections: 'shrink-0 px-6 pb-2',
  body: 'min-h-0 flex-1 overflow-y-auto px-6 py-5',
  // Fields of the section on screen
  section: 'drawer-section-enter',
  footer:
    'shrink-0 border-t border-[var(--color-border)] bg-[var(--color-surface-sunken)]/40 px-5 py-3',
} as const

/**
 * Form drawer footer
 * @type {Record<string, string>}
 */

export const DRAWER_ACTIONS = {
  // One row of glyphs on a phone, stacked lines from md
  stack: 'flex items-center gap-2 p-1 md:flex-col md:items-stretch',
  // Previous at the far left
  steps: 'contents md:flex md:items-center md:justify-between md:gap-2',
  step: 'group flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-full px-2 text-sm font-bold transition-colors hover:bg-[var(--color-hover)] md:min-h-0 md:min-w-0 md:justify-start md:rounded-[var(--radius-md)] md:py-2.5',
  stepBack: 'mr-auto',
  stepNext: 'ml-auto',
  stepLabel: 'hidden min-w-0 truncate md:block',
  stepIcon: 'h-5 w-5 shrink-0 text-[var(--color-ink-accent)] md:h-4 md:w-4',
  // Save and cancel side by side on wide screens
  pair: 'contents md:grid md:grid-cols-2 md:gap-2',
  // Filled gestures
  line: 'flex size-11 shrink-0 items-center justify-center gap-2.5 rounded-full text-sm font-bold text-[var(--color-on-brand)] transition-[filter] hover:brightness-90 disabled:pointer-events-none disabled:opacity-60 md:size-auto md:w-full md:rounded-[var(--radius-md)] md:px-4 md:py-3',
  lineLabel: 'hidden md:inline',
  save: 'bg-[var(--color-success)] !text-[var(--color-on-solid)]',
  cancel: 'bg-[var(--color-danger)] !text-[var(--color-on-solid)]',
  neutral: 'bg-[var(--color-hover)] !text-[var(--color-ink)]',
  icon: 'h-5 w-5 shrink-0 md:h-4.5 md:w-4.5',
  // One slim row of glyphs at every width, leaves the room to a wide form
  slimStack: 'flex items-center justify-end gap-2 p-1',
  slimSteps: 'contents',
  slimLine:
    'flex size-11 shrink-0 items-center justify-center rounded-full text-[var(--color-on-brand)] transition-[filter] hover:brightness-90 disabled:pointer-events-none disabled:opacity-60',
  slimIcon: 'h-5 w-5 shrink-0',
  // One row at every width: steps, then save and cancel always there
  compactStack: 'flex items-center gap-2 p-1',
  compactSteps: 'flex flex-1 items-center gap-2',
  compactLine:
    'flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full px-3 text-sm font-bold text-[var(--color-on-brand)] transition-[filter] hover:brightness-90 disabled:pointer-events-none disabled:opacity-60 md:px-4',
  divider: 'mx-1 hidden h-px bg-[var(--color-border)] md:block',
  note: 'mb-4 text-sm text-[var(--color-ink-subtle)]',
} as const
