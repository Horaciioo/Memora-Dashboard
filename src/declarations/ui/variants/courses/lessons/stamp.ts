/**
 * Course done ceremony and the stamp left on its card
 * @type {Record<string, string>}
 */

export const COURSE_STAMP = {
  overlay:
    'pointer-events-none fixed inset-0 z-[70] flex flex-col items-center justify-center gap-6',
  veil: 'absolute inset-0 bg-[color-mix(in_oklab,var(--color-ink)_30%,transparent)] transition-opacity duration-[var(--motion-duration-slow)]',
  veilGone: 'opacity-0',
  cheer:
    'rise-in relative text-4xl font-bold tracking-tight text-[var(--color-on-media)] drop-shadow-lg sm:text-5xl',
  stamp:
    'relative rounded-[var(--radius-lg)] border-[6px] border-[var(--color-apple-red)] px-6 py-3 text-2xl font-bold tracking-wide text-[var(--color-apple-red)] uppercase sm:text-4xl',
  stampSlam: 'stamp-slam bg-[color-mix(in_oklab,var(--color-on-media)_85%,transparent)]',
  // Flying to the card
  stampFly: 'transition-transform duration-[var(--motion-duration-celebrate)] ease-in-out',
  confetti: 'absolute top-1/2 left-1/2 h-3 w-2 rounded-sm confetti-piece',
  // Left on a finished card
  posterWrap: 'relative',
  cardStamp:
    'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-8 rounded-[var(--radius-md)] border-4 border-[var(--color-apple-red)] bg-[color-mix(in_oklab,var(--color-on-media)_80%,transparent)] px-3 py-1 text-sm font-bold tracking-wide whitespace-nowrap text-[var(--color-apple-red)] uppercase',
} as const
