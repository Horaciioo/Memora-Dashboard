/**
 * Floating sheet rising from the bottom edge
 * @type {Record<string, string>}
 */

export const BOTTOM_SHEET = {
  overlay:
    'overlay-enter fixed inset-0 z-50 flex items-end justify-center bg-[var(--color-scrim)] px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-lg md:hidden',
  frame: 'sheet-enter relative flex w-full max-w-lg flex-col items-center gap-4',
  // Title laid on the scrim, over the panel
  figure: 'w-full px-12 text-center text-[var(--color-on-media)]',
  panel:
    'relative flex max-h-[calc(100dvh-9rem)] w-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--glass-line)] bg-[var(--color-surface-raised)]/95 shadow-[var(--shadow-lg)]',
  // Same panel under a game HUD skin, colours come from the skin
  panelHud: 'relative flex max-h-[calc(100dvh-9rem)] w-full flex-col overflow-hidden',
  // Pulled down to close
  grip: 'flex shrink-0 cursor-grab touch-none justify-center pt-2.5 pb-1',
  gripBar: 'h-1 w-10 rounded-full bg-[var(--color-ink)]/20',
  close: 'absolute -top-1 right-0 !text-[var(--color-on-media)] hover:!bg-white/15',
  body: 'min-h-0 flex-1 overflow-y-auto p-4',
  figureTitle:
    'text-4xl leading-none font-bold tracking-tight uppercase italic drop-shadow-[0_2px_10px_rgb(0_0_0/0.5)]',
  figureLine: 'text-sm font-medium opacity-80 drop-shadow-[0_1px_6px_rgb(0_0_0/0.5)]',
} as const
