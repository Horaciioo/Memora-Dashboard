/**
 * Support guide
 * @type {Record<string, string>}
 */

export const SUPPORT_GUIDE = {
  wrap: 'relative',
  notch:
    'absolute top-1/2 left-0 z-20 flex h-28 w-7 -translate-y-1/2 items-center justify-center rounded-r-[var(--radius-lg)] bg-[var(--color-brand-600)] text-white shadow-[var(--shadow-scene)] transition-[width] hover:w-9 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
  notchIcon: 'h-4 w-4',
  panel:
    'guide-slide-in absolute inset-y-3 left-3 z-30 flex w-[min(20rem,calc(100%-1.5rem))] flex-col gap-4 overflow-y-auto rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-scene)]',
  panelHead: 'flex items-center justify-between gap-3',
  panelTitle: 'text-lg font-bold tracking-tight',
  close:
    'flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-ink-subtle)] hover:bg-[var(--color-hover)]',
  closeIcon: 'h-4 w-4',
  steps: 'relative flex flex-col gap-5 pl-7',
  // Vertical rail
  rail: 'absolute top-2 bottom-2 left-[0.6875rem] w-0.5 rounded-full bg-[var(--color-border)]',
  railFill:
    'absolute top-2 left-[0.6875rem] w-0.5 rounded-full bg-[var(--color-apple-green)] transition-[height] duration-[var(--motion-duration-celebrate)] ease-out',
  step: 'relative flex flex-col gap-1 transition-opacity duration-[var(--motion-duration-slow)]',
  stepDim: 'opacity-45',
  dot: 'absolute top-1 -left-7 flex h-6 w-6 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors duration-[var(--motion-duration-slow)]',
  dotTodo: 'border-[var(--color-border)] bg-[var(--color-surface)]',
  dotDone: 'border-[var(--color-apple-green)] bg-[var(--color-apple-green)] text-white',
  dotCurrent:
    'guide-dot-pulse border-[var(--color-apple-orange)] bg-[var(--color-surface)] text-[var(--color-apple-orange)]',
  stepTitle: 'font-bold',
  tips: 'flex flex-col gap-1 text-sm text-[var(--color-ink-subtle)]',
} as const
