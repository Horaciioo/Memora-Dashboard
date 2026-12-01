import { PLAY_PANEL } from '@/declarations/ui/variants/games/play'

/**
 * Setting rows of Play: groups on the panel, rows with a switch on the right
 * @type {Record<string, string>}
 */

export const PLAY_PREF = {
  group: 'flex flex-col gap-0.5 rounded-[var(--radius-lg)] bg-play-nest p-1.5',
  title: 'px-3 pt-1.5 pb-1 text-xs font-bold tracking-wide text-[var(--play-ink-faint)] uppercase',
  row: 'flex min-h-12 items-center justify-between gap-4 rounded-xl px-3 py-2 transition-colors hover:bg-play-lift',
  text: 'flex min-w-0 flex-col gap-0.5',
  label: 'text-sm font-bold text-[var(--play-ink)]',
  hint: 'text-xs text-[var(--play-ink-soft)]',
} as const

/**
 * Settings page of Play: section list beside one panel of nested groups
 * @type {Record<string, string>}
 */

export const PLAY_SETTINGS = {
  layout: 'grid items-start gap-4 md:gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]',
  nav: 'relative hidden flex-wrap gap-1 md:flex lg:sticky lg:top-4 lg:flex-col',
  // Phone: one menu instead of the list
  pick: 'md:hidden',
  // Gliding highlight under the open section
  box: 'tab-indicator pointer-events-none absolute top-0 left-0 rounded-xl bg-play-nest opacity-0',
  item: 'relative z-10 flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-3 text-left text-sm font-bold text-[var(--play-ink-soft)] transition-colors hover:text-[var(--play-ink)] focus-visible:outline-2 focus-visible:outline-[var(--play-key)]',
  itemOn: 'text-[var(--play-ink)]',
  logo: 'size-6 shrink-0',
  icon: 'size-5 shrink-0',
  divider: 'my-1 h-6 w-px shrink-0 self-center bg-play-nest lg:h-px lg:w-full',
  panel: `${PLAY_PANEL} flex min-w-0 flex-col gap-1.5 p-1.5 shadow-[var(--shadow-sm)]`,
  head: 'px-3.5 pt-3 pb-1.5 text-xl font-bold tracking-tight text-[var(--play-ink)]',
  group: 'flex flex-col gap-0.5 rounded-[var(--radius-lg)] bg-play-nest p-1.5',
  title: 'px-3 pt-1.5 pb-1 text-xs font-bold tracking-wide text-[var(--play-ink-faint)] uppercase',
  slot: 'px-3 py-2',
  reset:
    'mx-3 my-1.5 min-h-11 rounded-xl bg-play-lift px-4 text-sm font-bold text-[var(--play-ink)] transition-colors hover:bg-play-nest focus-visible:outline-2 focus-visible:outline-[var(--play-key)] md:min-h-10 md:self-start',
} as const
