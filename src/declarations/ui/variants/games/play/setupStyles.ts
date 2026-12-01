import { SETUP_TILE } from '@/declarations/ui/variants/games/play/shared'

/**
 * Setup drawer classes, picked in one colour
 * @param {string} picked - Picked tile class
 * @return {Record<string, string>} - Classes
 */

export const setupStyles = (picked: string) =>
  ({
    body: 'flex flex-col gap-3',
    head: 'flex items-center justify-between gap-4',
    // Label left, switch right
    switchRow:
      'flex min-h-14 items-center justify-between gap-4 rounded-2xl bg-white/[0.045] px-4 ring-1 ring-white/10',
    switchLabel: 'text-sm font-medium text-[var(--color-ink)]',
    count: 'shrink-0 text-sm font-bold tabular-nums text-[var(--color-ink-subtle)]',
    value: 'text-sm font-semibold text-[var(--color-ink)]',
    letters: 'flex flex-wrap gap-1.5',
    // Unchecked greyed, checked in colour, white letter both ways
    letter:
      'grid size-9 place-items-center rounded-[var(--radius-md)] border border-transparent bg-[var(--color-border-strong)] text-sm font-semibold text-white transition-colors hover:brightness-95',
    letterOn: picked,
    quick: 'grid grid-cols-2 gap-2 sm:flex',
    quickButton:
      'rounded-full px-3 py-1.5 text-xs font-bold text-[var(--color-ink-subtle)] hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
    // Preset chips, equal cells filling the row on a phone
    chips: 'grid grid-cols-[repeat(auto-fit,minmax(6rem,1fr))] gap-2 sm:flex sm:flex-wrap',
    chip: `${SETUP_TILE} min-h-11 px-3.5 text-center text-sm font-semibold tabular-nums`,
    chipOn: picked,
    // Stepper, its keys at both ends of the row on a phone
    stepper: 'grid grid-cols-[auto_1fr_auto] items-center gap-3 sm:flex',
    step: `${SETUP_TILE} grid size-11 place-items-center disabled:pointer-events-none disabled:opacity-40`,
    stepIcon: 'size-4',
    stepValue: 'min-w-10 text-center text-xl font-bold tabular-nums text-[var(--color-ink)]',
    // Choice cards
    cards: 'grid grid-cols-2 gap-3',
    card: `${SETUP_TILE} flex flex-col items-start gap-0.5 px-3.5 py-2.5 text-left`,
    cardOn: picked,
    cardTitle: 'text-sm font-semibold',
    cardNote: 'text-xs opacity-70',
    // Picture tiles, a drawing over its name
    art: 'grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4',
    artCard: `${SETUP_TILE} flex flex-col items-center gap-2 p-2.5 text-sm font-semibold`,
    artCardOn: picked,
    artFrame: 'grid h-20 w-full place-items-center',
    artLabel: 'truncate',
  }) as const

export type PlaySetupStyles = ReturnType<typeof setupStyles>
