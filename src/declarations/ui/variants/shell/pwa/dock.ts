/**
 * iPhone mock of the dock
 * @type {Record<string, string>}
 */

export const DOCK_PHONE = {
  host: 'hidden shrink-0 justify-center md:flex',
  device:
    'relative aspect-[9/19.5] w-[15.5rem] shrink-0 rounded-[2.6rem] bg-[var(--color-ink)] p-[0.45rem] shadow-[var(--shadow-lg)]',
  // Hardware buttons
  buttonLeft: 'absolute top-24 -left-[3px] h-9 w-[3px] rounded-l bg-[var(--color-ink)]',
  buttonLeftTall: 'absolute top-36 -left-[3px] h-14 w-[3px] rounded-l bg-[var(--color-ink)]',
  buttonRight: 'absolute top-32 -right-[3px] h-20 w-[3px] rounded-r bg-[var(--color-ink)]',
  screen:
    'relative flex size-full flex-col gap-3 overflow-hidden rounded-[2.2rem] bg-[var(--color-page)] px-4 pt-3',
  island: 'absolute top-2.5 left-1/2 z-10 h-5 w-[4.6rem] -translate-x-1/2 rounded-full bg-black',
  status: 'flex h-6 items-center justify-between px-2',
  statusIcons: 'flex items-center gap-1',
  // Page behind the dock
  content: 'flex flex-1 flex-col gap-3 overflow-hidden',
  bar: 'dock-glass absolute inset-x-2.5 bottom-5 z-10 flex h-[var(--shell-dock-h)] items-center justify-around rounded-full border px-1',
  indicator:
    'absolute bottom-1.5 left-1/2 z-10 h-1 w-20 -translate-x-1/2 rounded-full bg-[var(--color-ink)]',
  // Entries are not links here
  item: 'flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-full',
} as const
