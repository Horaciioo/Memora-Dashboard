/**
 * Card list styles
 * @type {Record<string, string>}
 */

export const LIST_STYLES = {
  // Glyph flagging a member who has private notes
  cardNotes: 'h-4 w-4 shrink-0 text-[var(--color-ink-accent)]',
  stack: 'flex flex-col gap-2',
  item: 'flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-2 py-3 md:gap-3 md:px-4 transition-[border-color,box-shadow] hover:border-[var(--color-border-strong)]',
  // Row washed in its stored colour on a phone
  itemAccent:
    'bg-linear-to-r from-[color-mix(in_srgb,var(--accent)_24%,transparent)] via-[color-mix(in_srgb,var(--accent)_8%,transparent)] to-transparent md:bg-none',
  // Words a phone drops
  desktopOnly: 'hidden md:inline-flex',
  itemClickable:
    'cursor-pointer hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-sm)]',
  card: 'flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface p-4 transition-[border-color,box-shadow]',
  cardClickable:
    'cursor-pointer hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-md)]',
  cardMuted: 'opacity-60',
  // Absent member
  cardAbsent: 'border-transparent bg-[var(--color-surface-sunken)] shadow-none',
  cardAbsentName: 'text-[var(--color-ink-subtle)]',
  cardAbsentNote:
    'flex shrink-0 items-center gap-1 text-xs font-medium whitespace-nowrap text-[var(--color-ink-subtle)] italic',
  cardAbsentGlyph: 'h-3.5 w-3.5 shrink-0',
  cardAbsentEmblems: 'opacity-50 grayscale',
  // One box per row on a phone
  grid: 'grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 xl:grid-cols-3',
  // Glyphs stay on the right, the notes word goes on a phone
  cardExtra: 'contents',
  cardNotesWrap: 'hidden md:inline-flex',
} as const

/**
 * Roomy record row styles
 * @type {Record<string, string>}
 */

export const RECORD_ROW = {
  stack: 'flex flex-col gap-3',
  root: 'flex cursor-pointer items-center gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface px-5 py-4 transition-[border-color,box-shadow] hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-sm)]',
  // Same row without the pointer
  static:
    'flex items-center gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface px-5 py-4',
  body: 'flex min-w-0 flex-1 flex-col gap-1',
  title: 'truncate text-base font-bold',
  meta: 'truncate text-sm text-[var(--color-ink-subtle)]',
  link: 'shrink-0 rounded-full p-2 text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
} as const

/**
 * Grouped card list styles
 * @type {Record<string, string>}
 */

export const GROUP_STYLES = {
  stack: 'flex flex-col',
  // Blocks of a page
  spaced: 'flex flex-col gap-12',
  section: 'flex flex-col gap-3',
  sectionDivided: 'border-t border-[var(--color-border)] mt-6 pt-6',
  // Page-level buckets
  ruledStack: 'flex flex-col divide-y divide-[var(--color-border)]',
  ruledSection: 'flex flex-col gap-4 py-8 first:pt-0 last:pb-0',
  heading: 'flex w-full items-center gap-2 text-left text-sm font-semibold text-[var(--color-ink)]',
  count: 'ml-auto font-normal text-[var(--color-ink-subtle)]',
  chevron: 'h-4 w-4 shrink-0 text-[var(--color-ink-subtle)] transition-transform',
  chevronOpen: 'rotate-180',
} as const
