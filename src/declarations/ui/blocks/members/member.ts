/**
 * Moderator file classes
 * @type {Record<string, string>}
 */

export const MEMBER_BLOCK = {
  frame: 'relative',
  frameCompact: 'relative row-span-3 md:row-auto',
  // Official logo on the portrait's corner
  divisionLogo: 'absolute -right-3 -bottom-3 h-14 w-14 drop-shadow-md',
  // Division stamped on the portrait's corner
  division:
    'absolute -right-1 -bottom-1 flex h-10 min-w-10 items-center justify-center rounded-full bg-[var(--color-brand-600)] px-1.5 text-sm font-bold text-[var(--color-on-brand)] ring-4 ring-[var(--color-surface-raised)]',
  // Role on the portrait's corner
  roleMark: 'absolute -right-3 -bottom-3 drop-shadow-md',
  roleGlyph: 'h-14 w-14',
  // Smaller portrait on a phone
  roleMarkCompact: 'absolute -right-2 -bottom-2 drop-shadow-md md:-right-3 md:-bottom-3',
  roleGlyphCompact: 'h-9 w-9 md:h-14 md:w-14',
  portrait:
    'block shrink-0 rounded-full transition-[filter] enabled:cursor-pointer enabled:hover:brightness-95 disabled:cursor-default',
  // Role glyph on portrait corner
  emblem:
    'absolute -right-1 -bottom-1 h-9 w-9 rounded-full bg-[var(--color-surface)] p-1 ring-2 ring-[var(--color-surface)]',
  // Read-only function list
  marks: 'flex flex-wrap items-center gap-x-4 gap-y-2',
  mark: 'inline-flex items-center gap-2',
  // Stacked marks & rule
  rows: 'flex flex-col gap-3',
  divider: 'block h-px w-full bg-[var(--color-border)]',
} as const

/**
 * Moderator file identity rail
 * @type {Record<string, string>}
 */

export const MEMBER_FILE = {
  layout:
    'grid grid-cols-1 gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-start xl:grid-cols-[21rem_minmax(0,1fr)]',
  main: 'flex min-w-0 flex-col gap-6',
  // Rail follows scroll on wide
  railStack:
    'flex flex-col gap-3 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto [&>*]:shrink-0',
  // Timeline of the rail
  railTimeline: 'hidden lg:block',
  rail: 'flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface shadow-[var(--shadow-sm)]',
  head: 'grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 px-4 pt-4 text-left md:flex md:flex-col md:gap-2 md:px-5 md:pt-7 md:text-center',
  name: 'text-xl font-bold tracking-tight break-words',
  role: 'text-xs font-bold tracking-wide text-[var(--color-brand-800)] uppercase',
  status:
    'inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-surface-sunken)] px-2.5 py-1 text-xs font-semibold text-[var(--color-ink-subtle)]',
  // Dismissed or resigned
  departed: 'cursor-help text-xs font-bold tracking-wide text-[var(--color-danger)] uppercase',
  statusGlyph: 'h-4 w-4 shrink-0',
  functions: 'flex items-center gap-2 md:justify-center',
  body: 'mt-3 flex flex-col gap-5 border-t border-[var(--color-border)] p-4 md:mt-5 md:p-5',
  groupTitle: 'text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  lock: 'px-5 pt-3 text-center',
  memoraId: 'font-[family-name:var(--font-mono)] text-xs',
  // Property list of a rail
  railList: 'flex flex-col gap-5',
  railItem: 'flex flex-col gap-1.5',
  factValue: 'text-sm font-medium',
  factEmpty: 'text-sm text-[var(--color-ink-subtle)] italic',
  // Note card
  note: 'flex min-h-24 flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface p-4 shadow-[var(--shadow-sm)]',
  notePinned: 'border-[var(--color-brand-200)] bg-[var(--color-brand-50)]',
  noteHead: 'flex items-center gap-2 text-xs text-[var(--color-ink-subtle)]',
  noteBody: 'text-sm leading-relaxed whitespace-pre-wrap',
  notesGrid: 'grid grid-cols-1 gap-4 sm:grid-cols-2',
  // Pinned note under the rail details
  pinned: 'flex flex-col gap-1.5',
  pinnedNote: 'flex flex-col gap-1 rounded-[var(--radius-md)] bg-[var(--color-surface-sunken)] p-4',
  pinnedLabel: 'text-xs font-bold tracking-wide uppercase',
  // Social tile
  social:
    'flex items-center gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface p-3 transition-colors hover:bg-[var(--color-hover)]',
  socialLogo:
    'flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-surface-sunken)]',
  socialsGrid: 'grid grid-cols-1 auto-rows-[4.5rem] gap-3 sm:grid-cols-2',
  socialAdd: 'h-full',
  // Own mark & link glyph sizes
  socialNetwork: 'h-6 w-6',
  socialLink: 'h-5 w-5',
  // Edited by click
  clickable: 'cursor-pointer',
  // Birthday & its mark
  birthday: 'flex flex-wrap items-center gap-3',
  roleValue: 'inline-flex items-center gap-2',
  reasonTag: 'self-start',
  more: 'self-start text-sm font-semibold text-[var(--color-brand-800)] underline-offset-4 hover:underline',
} as const

/**
 * Session lines of the Participation box
 * @type {Record<string, string>}
 */

export const PARTICIPATION_BOX = {
  list: 'flex flex-col gap-3',
  box: 'flex w-full flex-col gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface px-4 py-2 text-left transition-colors',
  link: 'cursor-pointer hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  // Access taken back
  revoked: 'card-danger',
  head: 'flex items-center gap-3',
  body: 'flex min-w-0 flex-col gap-1.5',
  tabs: 'mb-4',
  title: 'min-w-0 truncate font-semibold',
  period: 'text-sm font-normal text-[var(--color-ink-subtle)]',
  facts: 'flex flex-col gap-1 text-sm text-[var(--color-ink-subtle)]',
  fact: 'flex gap-1.5',
  factLabel: 'font-semibold text-[var(--color-ink)]',
} as const
