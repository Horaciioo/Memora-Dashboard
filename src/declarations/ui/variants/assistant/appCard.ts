/**
 * Card inviting to install
 * @type {Record<string, string>}
 */

export const APP_CARD = {
  card: 'app-card group relative flex min-h-48 w-full items-stretch gap-3 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] pl-4 shadow-[var(--shadow-md)] transition-[translate,box-shadow] hover:-translate-y-0.5 hover:shadow-[var(--shadow-lg)] motion-reduce:transition-none',
  wash: 'pointer-events-none absolute inset-0 bg-[image:var(--gradient-accent-glass)] opacity-20',
  body: 'relative flex min-w-0 flex-1 flex-col items-start justify-center gap-2 py-4',
  title: 'text-xl font-bold tracking-tight',
  lead: 'text-sm leading-snug text-[var(--color-ink-subtle)]',
  action:
    'btn-primary mt-1 inline-flex min-h-11 items-center rounded-[var(--radius-md)] bg-[var(--color-brand-600)] px-5 text-sm font-bold text-[var(--color-on-brand)] transition-[filter] group-hover:brightness-95',
  promise: 'text-xs text-[var(--color-ink-subtle)]',
  // Phone peeking from the bottom
  phone:
    'relative mt-4 mr-4 flex w-36 shrink-0 flex-col gap-1.5 self-stretch overflow-hidden rounded-t-[1.75rem] border-4 border-b-0 border-[var(--color-ink)] bg-[var(--color-background)] px-1.5 pt-6',
  island:
    'absolute top-1.5 left-1/2 h-2.5 w-12 -translate-x-1/2 rounded-full bg-[var(--color-ink)]',
  push: 'app-card-push flex items-start gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-surface-sunken)] p-1.5',
  pushMark: 'h-4 shrink-0',
  pushBody: 'flex min-w-0 flex-col',
  pushTime: 'text-[0.625rem] leading-none text-[var(--color-ink-subtle)] tabular-nums',
  pushText: 'text-[0.6875rem] leading-tight font-semibold',
} as const
