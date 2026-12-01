/**
 * Installed application surfaces: offline, install hint
 * @type {Record<string, string>}
 */

export const PWA_STYLES = {
  // New version, covers the whole screen
  // Lost network, a strip above the page
  offline:
    'flex items-center justify-center gap-2 bg-[var(--color-ink)] px-4 py-2 text-center text-xs font-medium text-[var(--color-page)] print:hidden',
  offlineIcon: 'size-4 shrink-0',
  // Install hint, above the dock
  hint: 'sheet-enter bg-[var(--color-surface)] fixed inset-x-3 bottom-[var(--shell-dock-clearance)] z-40 flex flex-col gap-4 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] p-5 shadow-[var(--shadow-lg)] isolate md:hidden print:hidden',
  hintWash: 'pointer-events-none absolute inset-0 -z-10 bg-[image:var(--gradient-soft)] opacity-30',
  hintHead: 'flex items-center gap-4',
  hintIcon:
    'size-14 shrink-0 rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-1.5 shadow-[var(--shadow-md)]',
  hintBody: 'flex min-w-0 flex-1 flex-col gap-1',
  hintTitle: 'text-base font-semibold leading-tight',
  hintLead: 'text-sm leading-snug text-[var(--color-ink-subtle)]',
  hintActions: 'flex flex-col gap-1',
  hintSecondary: 'flex items-center justify-center gap-2',
  // Fallback page
  offlineFrame: 'flex w-full flex-col items-center gap-3 text-center',
  offlinePage:
    'mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-6 py-12',
} as const
