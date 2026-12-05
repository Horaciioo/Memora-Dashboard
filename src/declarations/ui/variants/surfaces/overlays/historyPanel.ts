/**
 * Journal panel on right edge
 * @type {Record<string, string>}
 */

export const HISTORY_PANEL = {
  // Page stays undimmed
  catcher:
    'fixed inset-x-0 bottom-0 top-[calc(var(--shell-top-bar-h)+env(safe-area-inset-top))] z-[45] md:top-14',
  // Floating box under the bar
  panel:
    'drawer-enter fixed right-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-3 top-[calc(var(--shell-top-bar-h)+env(safe-area-inset-top)+0.5rem)] z-50 flex flex-col overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-surface-raised)] shadow-[var(--shadow-lifted)] md:top-16 md:right-6 md:bottom-6 md:left-auto md:w-[26rem]',
  close: 'absolute top-2 left-2',
  body: 'min-h-0 flex-1 overflow-y-auto',
  group: 'px-3 py-3',
} as const
