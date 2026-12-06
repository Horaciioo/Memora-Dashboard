/**
 * Shared creator box
 * @type {Record<string, string>}
 */

export const CREATOR_BOX = {
  root: 'flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] shadow-[var(--shadow-md)]',
  banner:
    'relative isolate flex min-h-20 w-full cursor-pointer items-center gap-4 overflow-hidden bg-[var(--color-media-shade)] px-4 py-3 text-left text-[var(--color-on-media)] sm:px-6',
  portrait: 'shrink-0 shadow-[var(--shadow-lg)] ring-2 ring-[var(--color-on-media)]',
  groupSpacing: 'mt-6',
  identity: 'flex min-w-0 flex-1 flex-col gap-0.5',
  name: 'min-w-0 flex-1 truncate text-xl font-bold tracking-tight sm:text-2xl',
  subtitle: 'truncate text-caption font-medium opacity-90',
  chevron:
    'size-5 shrink-0 transition-transform duration-[var(--motion-duration-slow)] ease-[var(--motion-ease-out)]',
  chevronOpen: 'rotate-180',
  fold: 'grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
  foldOpen:
    'grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
  foldClip: 'min-h-0 overflow-hidden',
  box: 'card-surface p-4 opacity-0 -translate-y-3 transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none sm:p-5',
  boxOpen:
    'card-surface p-4 opacity-100 translate-y-0 transition-[opacity,translate] delay-100 duration-400 ease-out motion-reduce:transition-none sm:p-5',
} as const
