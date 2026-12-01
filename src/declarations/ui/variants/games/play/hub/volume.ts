/**
 * Volume slider of a game or of the settings
 * @type {Record<string, string>}
 */

export const PLAY_VOLUME_UI = {
  row: 'flex items-center gap-3',
  mute: 'shrink-0 text-[var(--play-ink,var(--color-ink))]',
  icon: 'size-5',
  slider: 'min-w-0 flex-1 cursor-pointer accent-[var(--play-accent,var(--color-ink-accent))]',
  follow:
    'self-start px-1 text-xs font-bold text-[var(--play-ink-soft,var(--color-ink-subtle))] underline underline-offset-2',
  followed: 'px-1 text-xs text-[var(--play-ink-soft,var(--color-ink-subtle))]',
}
