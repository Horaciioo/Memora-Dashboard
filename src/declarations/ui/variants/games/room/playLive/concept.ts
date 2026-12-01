/**
 * Concept window of a game hub: its steps, the golf powers
 * @type {Record<string, string>}
 */

export const PLAY_CONCEPT_UI = {
  root: 'flex flex-col gap-4',
  list: 'flex flex-col',
  // Rail outside the box, the card beside it
  step: 'flex gap-3 not-last:*:last:mb-2',
  rail: 'flex flex-col items-center self-stretch',
  stepNumber:
    'grid size-8 shrink-0 place-items-center rounded-full bg-[var(--play-key)] text-sm font-extrabold text-[var(--play-key-ink)] tabular-nums',
  // Whole dashes only, so the rail runs on across the boxes
  stepLine:
    'w-0.5 flex-1 bg-[linear-gradient(to_bottom,var(--play-key)_0_60%,transparent_60%)] bg-size-[0.125rem_0.625rem] bg-repeat-round opacity-60 first:mb-1 last:mt-1',
  // Margin, not padding, so the rail stretches over the gap
  stepBody: 'play-raised flex min-w-0 flex-1 flex-col gap-1 p-4',
  stepTitle: 'text-base font-extrabold tracking-tight text-[var(--play-ink)]',
  stepText: 'text-sm text-[var(--play-ink-soft)]',
  powers: 'flex flex-col gap-3 pt-2',
  powersTitle: 'text-sm font-extrabold tracking-wide text-[var(--play-ink)] uppercase',
  powerGrid: 'grid gap-2 sm:grid-cols-2',
  power: 'play-raised flex gap-3 p-3',
  powerIcon: 'grid size-10 shrink-0 place-items-center rounded-xl text-white',
  bonus: 'bg-[var(--play-golf)]',
  malus: 'bg-[var(--play-bomb)]',
  glyph: 'size-5',
  powerText: 'flex min-w-0 flex-col gap-0.5',
  powerHead: 'flex items-baseline gap-2',
  powerName: 'text-sm font-extrabold text-[var(--play-ink)]',
  kindBonus: 'text-[0.65rem] font-extrabold tracking-widest text-[var(--play-golf)] uppercase',
  kindMalus: 'text-[0.65rem] font-extrabold tracking-widest text-[var(--play-bomb)] uppercase',
  powerEffect: 'text-xs leading-snug text-[var(--play-ink-soft)]',
} as const
