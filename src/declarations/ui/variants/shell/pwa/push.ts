/**
 * Push device card, shared by the settings and the home
 * @type {Record<string, string>}
 */

export const PUSH_INVITE = {
  card: 'card-surface relative isolate flex flex-wrap items-center gap-x-5 gap-y-4 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] p-5 shadow-[var(--shadow-sm)] sm:p-6',
  wash: 'pointer-events-none absolute inset-0 -z-10 bg-[image:var(--gradient-soft)] opacity-40',
  orb: 'relative grid size-16 shrink-0 place-items-center rounded-full bg-[image:var(--gradient-figure)] text-[var(--color-on-brand)] shadow-[var(--shadow-md)]',
  ring: 'push-orb-ring pointer-events-none absolute inset-0 rounded-full border border-[var(--color-brand-600)]',
  phone: 'h-10 w-auto',
  body: 'flex min-w-0 flex-1 basis-64 flex-col gap-1',
  title: 'text-section font-semibold tracking-tight',
  lead: 'text-sm leading-snug text-[var(--color-ink-subtle)]',
  hint: 'text-xs leading-snug text-[var(--color-ink-subtle)]',
  actions: 'flex shrink-0 flex-wrap items-center gap-2',
  cta: 'push-cta-sheen',
} as const

/**
 * Push settings and console
 * @type {Record<string, string>}
 */

export const PUSH_STYLES = {
  stack: 'flex flex-col gap-4',
  status: 'text-sm text-[var(--color-ink-subtle)]',
  actions: 'flex flex-wrap items-center gap-2',
  categoryLabel: 'flex min-w-0 flex-1 items-start gap-3',
  categoryIcon: 'mt-0.5 size-5 shrink-0 text-[var(--color-ink-subtle)]',
  categoryText: 'flex min-w-0 flex-col gap-0.5',
  categoryName: 'text-sm font-medium',
  categoryLead: 'text-xs text-[var(--color-ink-subtle)]',
  deviceName: 'flex min-w-0 flex-1 flex-col gap-0.5',
  deviceTitle: 'flex items-center gap-2 text-sm font-medium',
  deviceIcon: 'size-4 shrink-0 text-[var(--color-ink-subtle)]',
  deviceMeta: 'text-xs text-[var(--color-ink-subtle)]',
  // Phone mock of one catalogue entry
  preview:
    'flex min-w-0 flex-1 items-start gap-3 rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-3 shadow-[var(--shadow-sm)]',
  previewIcon: 'size-9 shrink-0 rounded-[var(--radius-sm)]',
  previewText: 'flex min-w-0 flex-col gap-0.5',
  previewTitle: 'truncate text-sm font-semibold',
  previewBody: 'text-sm leading-snug',
  previewMeta: 'text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  catalogueRow: 'flex flex-col gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center',
  journalMember: 'font-medium',
  journalMuted: 'text-[var(--color-ink-subtle)] italic',
} as const
