/**
 * Settings box of the Mod View
 * @type {Record<string, string>}
 */

export const MODVIEW_SETTINGS = {
  root: 'flex h-[min(34rem,70vh)] flex-col gap-4 sm:flex-row sm:gap-6',
  nav: 'glass-thick relative flex shrink-0 flex-row gap-2 self-start rounded-[var(--radius-xl)] border p-3 sm:w-56 sm:flex-col',
  item: 'relative z-10 flex items-center gap-3 rounded-[var(--radius-lg)] px-4 py-3 text-left text-sm font-bold text-[var(--color-ink-subtle)] transition-[background-color,color,transform] duration-[var(--motion-duration-base)] active:scale-[0.97] hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  itemOn: 'text-[var(--color-ink)] hover:bg-transparent hover:text-[var(--color-ink)]',
  // Glass pill gliding under the open item
  pill: 'tab-indicator glass-pill pointer-events-none absolute top-0 left-0 rounded-[var(--radius-lg)]',
  icon: 'h-4 w-4 shrink-0 transition-transform duration-[var(--motion-duration-base)]',
  iconOn: 'scale-110',
  // Switches together, the choices below
  groups: 'flex flex-col gap-5',
  list: 'glass-thick flex flex-col divide-y divide-[var(--color-border)] rounded-[var(--radius-lg)] border px-5',
  row: 'flex items-center justify-between gap-4 py-4 text-base font-medium',
  choice: 'w-48 shrink-0',
  gesture:
    'flex w-full items-center py-4 text-left text-base font-medium hover:text-[var(--color-ink-accent)]',
  // Scrollbar rides the dialog edge, past the body padding
  page: 'min-h-0 min-w-0 flex-1 overflow-y-auto p-1 -mr-5 pr-5 sm:-mr-8 sm:pr-8',
  swap: 'page-swap',
} as const
