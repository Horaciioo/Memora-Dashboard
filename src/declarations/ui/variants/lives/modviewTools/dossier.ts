/**
 * Suggestion title colour by measure
 * @type {Record<string, { text: string }>}
 */

export const MODVIEW_VERDICT: Record<string, { text: string }> = {
  WARN: { text: 'text-[var(--color-sanction-warn)]' },
  TIMEOUT: { text: 'text-[var(--color-sanction-timeout)]' },
  BAN: { text: 'text-[var(--color-sanction-ban)]' },
  DELETE: { text: 'text-[var(--color-sanction-delete)]' },
}

/**
 * Viewer dossier in the viewer card
 * @type {Record<string, string>}
 */

export const MODVIEW_DOSSIER = {
  root: 'flex flex-col gap-4',
  head: 'flex items-center justify-between gap-2',
  label: 'text-xs font-bold tracking-wide text-[var(--color-ink-accent)] uppercase',
  note: 'text-xs text-[var(--color-ink-subtle)]',
  ladder: 'flex flex-col gap-1.5',
  ladderName: 'flex items-baseline justify-between gap-2 text-sm font-semibold',
  ladderStep: 'shrink-0 text-xs text-[var(--twitch-muted)] italic',
  dots: 'flex gap-1',
  dot: 'h-2 flex-1 rounded-full bg-[color-mix(in_oklab,var(--color-ink)_22%,transparent)]',
  dotOn: 'bg-[var(--color-danger)]',
  dotNext: 'bg-[var(--color-brand-400)]',
  next: 'text-xs text-[var(--twitch-muted)]',
  box: 'relative flex flex-col',
  rowTitle: 'min-w-0 text-sm font-bold',
  rowFoot: 'flex items-center justify-between gap-2',
  history:
    'flex max-h-72 flex-col overflow-y-auto rounded-[var(--radius-md)] bg-[var(--twitch-head)] px-3 py-1',
  row: 'relative flex flex-col gap-0.5 py-2.5 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[color-mix(in_oklab,var(--color-ink)_22%,transparent)] last:after:hidden',
  rowHead: 'flex items-baseline justify-between gap-2',
  rowKind: 'text-sm font-bold',
  rowDate: 'shrink-0 text-xs text-[var(--twitch-muted)]',
  rowReason: 'text-sm break-words',
  rowLine: 'text-xs text-[var(--twitch-muted)]',
  summary: 'text-sm font-semibold',
  rowBy: 'text-xs text-[var(--twitch-muted)] italic',
  line: 'text-xs text-[var(--color-ink-subtle)]',
  empty: 'text-xs text-[var(--color-ink-subtle)] italic',
  section: 'flex flex-col gap-2',
} as const
