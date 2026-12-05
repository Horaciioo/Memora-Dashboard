/**
 * Tab styles
 * @type {Record<string, string>}
 */

export const TABS_STYLES = {
  list: 'relative flex w-fit max-w-full gap-1 overflow-x-auto rounded-[var(--radius-lg)] glass-soft p-1',
  // Strip centred over panel from sm
  listCentered: 'sm:mx-auto',
  // Phone strip spans row
  listFull: 'max-sm:w-full',
  tabFull: 'max-sm:flex-1',
  contentFull: 'justify-center',
  tab: 'relative z-10 min-h-11 shrink-0 rounded-[calc(var(--radius-lg)-0.25rem)] px-3 py-1.5 text-sm font-medium sm:px-3.5 md:min-h-0 text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  // Open tab on glass pill
  active:
    'font-semibold text-[var(--color-ink)] hover:bg-transparent hover:text-[var(--color-ink)]',
  flagged: 'text-[var(--color-danger)]',
  // Administration tab
  danger: 'text-[var(--color-danger)] hover:text-[var(--color-danger)]',
  activeDanger:
    'font-semibold text-[var(--color-danger)] hover:bg-transparent hover:text-[var(--color-danger)]',
  // Glass pill under open tab
  indicator:
    'tab-indicator glass-pill pointer-events-none absolute top-1 bottom-1 left-0 rounded-[calc(var(--radius-lg)-0.25rem)]',
  // Pulse ringing the open tab
  arrive: 'tab-arrive',
  panel: 'pt-4',
  content: 'flex items-center',
  icon: 'h-5 w-5 shrink-0 md:h-4 md:w-4',
  // Dark grey glyph
  iconTone: 'text-[var(--color-ink)]/80',
  label: 'whitespace-nowrap',
  // Glyph tab no words on phone
  labelBeside: 'hidden pl-1.5 md:inline',
} as const

/**
 * Play tab strip with pill
 * @type {Record<string, string>}
 */

export const TABS_PLAY = {
  ...TABS_STYLES,
  list: 'relative flex w-fit max-w-full gap-1 overflow-x-auto rounded-[var(--radius-lg)] bg-[var(--play-chip)] p-1 ring-1 ring-[var(--play-line)]',
  tab: 'relative z-10 min-h-11 shrink-0 rounded-[calc(var(--radius-lg)-0.25rem)] px-3 py-1.5 text-sm font-semibold text-[var(--play-ink-soft)] transition-colors hover:text-[var(--play-ink)] sm:px-3.5 md:min-h-0',
  active: 'text-[var(--play-key-ink)] hover:text-[var(--play-key-ink)]',
  danger: 'text-[var(--play-alert)] hover:text-[var(--play-alert)]',
  activeDanger: 'text-[var(--play-key-ink)] hover:text-[var(--play-key-ink)]',
  indicator:
    'tab-indicator pointer-events-none absolute top-1 bottom-1 left-0 rounded-[calc(var(--radius-lg)-0.25rem)] bg-[var(--play-key)] shadow-[0_0.2rem_0_var(--play-key-deep)]',
  iconTone: '',
} as const

/**
 * Underlined strip of a panel
 * @type {Record<string, string>}
 */

export const TABS_UNDERLINE = {
  ...TABS_STYLES,
  list: 'relative flex w-full gap-5 overflow-x-auto border-b border-[var(--color-border)]',
  tab: 'relative z-10 min-h-11 shrink-0 py-2.5 text-sm font-medium text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)] md:min-h-0',
  active: 'font-semibold text-[var(--color-ink)]',
  indicator:
    'tab-indicator pointer-events-none absolute bottom-0 left-0 h-0.5 bg-[var(--color-ink)]',
} as const

/**
 * Corner ribbon styles
 * @type {Record<string, string>}
 */

export const RIBBON_STYLES = {
  wrap: 'pointer-events-none absolute top-0 right-0 h-28 w-28 overflow-hidden',
  band: 'absolute top-6 -right-8 flex w-[150px] items-center justify-center gap-1 rotate-45 py-1.5 text-micro font-bold tracking-wide uppercase',
  fold: 'absolute -bottom-1.5 h-0 w-0 border-[6px] border-transparent border-t-[var(--color-ink)]/30',
  foldLeft: 'left-0',
  foldRight: 'right-0',
} as const
