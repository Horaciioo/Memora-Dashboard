/**
 * Console classes
 * @type {Record<string, string>}
 */

export const CONSOLE_BLOCK = {
  banner:
    'flex flex-wrap items-center gap-3 rounded-[var(--radius-lg)] border border-[var(--view)]/35 bg-[var(--view)]/8 px-4 py-3',
  bannerGlyph:
    'flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--view)]/15 text-[var(--view)]',
  bannerIcon: 'h-4 w-4',
  bannerBody: 'flex min-w-0 flex-1 flex-col',
  bannerTitle: 'text-sm font-semibold text-[var(--color-ink)]',
  bannerLead: 'text-xs text-[var(--color-ink-subtle)]',
  grid: 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4',
  tile: 'flex flex-col gap-1 rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface p-4',
  tileLabel: 'text-xs font-medium tracking-wide text-[var(--color-ink-subtle)] uppercase',
  tileValue: 'font-[family-name:var(--font-display)] text-2xl leading-none',
  tileMax: 'font-sans text-sm text-[var(--color-ink-subtle)]',
  tileHint: 'text-xs text-[var(--color-ink-subtle)]',
  rows: 'flex flex-col divide-y divide-[var(--color-border)]',
  row: 'flex flex-wrap items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0',
  rowLabel: 'flex min-w-0 items-center gap-2 text-sm font-medium',
  rowIcon: 'h-4 w-4 shrink-0 text-[var(--color-ink-subtle)]',
  rowMeta: 'font-[family-name:var(--font-mono)] text-xs text-[var(--color-ink-subtle)]',
  rowStatus: 'flex flex-wrap items-center gap-2',
  cardHead: 'flex flex-wrap items-center gap-2',
  cardIcon: 'h-4 w-4 shrink-0 text-[var(--color-ink-accent)]',
  cardTitle: 'font-bold',
  cardLead: 'text-sm text-[var(--color-ink-subtle)]',
  chooser: 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3',
  choice:
    'flex items-center gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface p-4 text-left transition-colors hover:border-[var(--view)] hover:bg-[var(--color-surface)]',
  choiceActive: 'border-[var(--view)] bg-[var(--view)]/8',
  choiceName: 'truncate text-sm font-semibold',
  choiceMeta: 'truncate text-xs text-[var(--color-ink-subtle)]',
} as const

/**
 * Access console classes — a rail of roles that collapses into a three-tab panel
 * @type {Record<string, string>}
 */

export const ACCESS_CONSOLE = {
  shell: 'flex flex-col gap-6 lg:flex-row lg:items-start',
  rail: 'flex flex-col gap-5 lg:w-72 lg:shrink-0',
  railHidden: 'hidden lg:flex',
  category: 'flex flex-col gap-1',
  categoryHead:
    'flex items-center gap-2 px-1 pb-1 text-micro font-semibold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  row: 'group flex w-full items-center gap-2.5 rounded-[var(--radius-md)] px-2.5 py-2 text-left text-sm transition-colors hover:bg-[var(--color-hover)]',
  rowActive: 'bg-[var(--color-hover)] font-medium',
  rowLocked: 'opacity-60',
  rowIcon: 'h-4 w-4 shrink-0 text-[var(--color-ink-subtle)]',
  rowLabel: 'min-w-0 flex-1 truncate',
  rowCount: 'shrink-0 text-xs tabular-nums text-[var(--color-ink-subtle)]',
  add: 'mt-1 flex w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-dashed border-[var(--color-border-strong)] px-2.5 py-1.5 text-xs font-medium text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  addIcon: 'h-3.5 w-3.5',
  detail: 'min-w-0 flex-1',
  back: 'mb-3 inline-flex items-center gap-1 text-sm text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)] lg:hidden',
  toggle:
    'inline-flex items-center gap-1 text-sm text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)]',
  backIcon: 'h-4 w-4',
  detailHead: 'flex flex-wrap items-center gap-3 pb-8',
  detailActions: 'ms-auto flex shrink-0 items-center gap-2',
  detailDot: 'h-3 w-3 shrink-0 rounded-full',
  detailIcon: 'h-5 w-5 shrink-0 text-[var(--color-ink-subtle)]',
  detailName: 'text-lg font-bold',
  detailKind: 'text-xs text-[var(--color-ink-subtle)]',
  prompt:
    'rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] px-4 py-12 text-center text-sm text-[var(--color-ink-subtle)]',
  form: 'flex max-w-lg flex-col gap-4',
  members: 'flex flex-col gap-1',
  memberRow: 'flex items-center gap-1',
  simulation: 'flex max-h-[60dvh] flex-col gap-4 overflow-y-auto',
  simulationSection: 'flex flex-col gap-2',
  simulationTitle: 'text-sm font-bold',
  simulationTags: 'flex flex-wrap gap-1.5',
  layerBar: 'pb-4',
  member:
    'flex min-w-0 flex-1 items-center gap-3 rounded-[var(--radius-md)] px-2 py-1.5 transition-colors hover:bg-[var(--color-hover)]',
  memberName: 'min-w-0 flex-1 truncate text-sm',
  memberRole: 'shrink-0 text-xs text-[var(--color-ink-subtle)]',
  perimeter: 'flex flex-col gap-3',
  creator:
    'flex flex-col gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface p-4',
  creatorHead: 'flex items-center gap-3',
  creatorName: 'min-w-0 flex-1 truncate text-sm font-semibold',
  creatorMeta: 'shrink-0 text-xs tabular-nums text-[var(--color-ink-subtle)]',
} as const
