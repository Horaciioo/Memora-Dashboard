/**
 * Vertical stage list
 * @type {Record<string, string>}
 */

export const STAGE_LIST = {
  stage: 'relative flex gap-4 pb-7 last:pb-0',
  // Thread running between two bare glyphs
  stageRail: 'absolute top-9 bottom-1 left-3 w-px -translate-x-1/2 bg-[var(--color-border-strong)]',
  stageRailDone: 'bg-[var(--color-success)]/50',
  stageRailDashed:
    'w-0 border-l-2 border-dashed border-[var(--color-border-strong)] bg-transparent',
  stageRailDashedDone: 'dash-done',
  stageChip:
    'z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-[var(--color-info)]',
  stageChipDone:
    'z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-[var(--color-success)]',
  stageChipLate:
    'z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-[var(--color-danger)]',
  stageChipOff:
    'z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-[var(--color-ink-subtle)]/60 opacity-50 grayscale',
  stageGlyph: 'h-6 w-6',
  stageBody: 'flex min-w-0 flex-1 flex-col gap-1.5',
  stageHead: 'flex min-w-0 flex-wrap items-center gap-2.5',
  stageTitle: 'text-base font-bold tracking-tight',
  stageTitleCurrent: 'text-[var(--color-info)]',
  stageLead: 'text-sm text-[var(--color-ink-subtle)]',
  stageActions: 'flex flex-wrap items-center gap-3',
  // Drop target outline
  stageDrop:
    'rounded-[var(--radius-md)] outline-2 outline-dashed outline-offset-4 outline-[var(--color-border-strong)]',
  stageDropOver: 'bg-[var(--color-surface-sunken)] outline-[var(--color-info)]',
} as const

/**
 * Discreet timeline laid in a corner
 * @type {Record<string, string>}
 */

export const STAGE_COMPACT = {
  root: 'opacity-80',
  stage: 'relative flex gap-2.5 pb-3 last:pb-0',
  stageRail:
    'absolute top-6 bottom-1 left-2 w-0 -translate-x-1/2 border-l border-dashed border-[var(--color-border-strong)]',
  stageRailDone: 'border-[var(--color-success)]/50',
  // Room list takes when not full
  stageSpaced: 'pb-8',
  stageChip: 'z-10 flex h-4 w-4 shrink-0 items-center justify-center',
  stageGlyph: 'h-4 w-4',
  stageTitle: 'text-sm leading-4 font-semibold',
  stageTitleDone: 'line-through decoration-[var(--color-ink-subtle)]/60',
  stageTitleCurrent: 'text-[var(--color-info)]',
  tone: {
    done: 'text-[var(--color-success)]',
    current: 'text-[var(--color-info)]',
    late: 'text-[var(--color-danger)]',
    upcoming: 'text-[var(--color-ink-subtle)]/60',
  },
} as const
