/**
 * Leave game question, a glass window over the room
 * @type {Record<string, string>}
 */

export const PLAY_LEAVE_UI = {
  window: 'max-w-sm items-center gap-5 p-6 text-center',
  title: 'text-xl font-bold tracking-tight text-[var(--play-ink)]',
  text: 'text-sm text-[var(--play-ink-soft)]',
  keys: 'flex w-full flex-col-reverse gap-3 sm:flex-row sm:justify-center',
  key: 'justify-center',
} as const
