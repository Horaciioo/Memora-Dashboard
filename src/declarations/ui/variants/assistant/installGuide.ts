const STEP = 'flex shrink-0 snap-start flex-col gap-2'

/**
 * Screens row inside the talk
 * @type {Record<string, string>}
 */

export const GUIDE_STYLES = {
  // Swiped sideways on phones
  list: 'mt-3 flex snap-x gap-3 overflow-x-auto pb-2',
  phoneStep: `${STEP} w-48`,
  wideStep: `${STEP} w-64`,
  caption: 'flex items-start gap-2 text-xs leading-snug',
  number:
    'flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-sunken)] text-[0.6875rem] font-bold tabular-nums',
} as const
