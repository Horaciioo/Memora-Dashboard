/**
 * Account lookup line
 * @type {Record<string, string>}
 */

export const HANDLE_LOOKUP_STYLES = {
  line: 'flex items-center gap-1.5 text-xs font-medium',
  icon: 'h-3.5 w-3.5 shrink-0',
  found: 'text-[var(--color-success)]',
  missing: 'text-[var(--color-danger)]',
  unknown: 'text-[var(--color-ink-subtle)]',
  // Accounts to pick from
  list: 'flex flex-col gap-1',
  match:
    'flex w-full items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-2 text-left transition-colors hover:bg-[var(--color-hover)] focus-visible:bg-[var(--color-hover)] focus-visible:outline-none',
  matchBody: 'flex min-w-0 flex-col',
  matchName: 'truncate text-sm font-semibold',
  matchHandle:
    'truncate font-[family-name:var(--font-mono)] text-xs text-[var(--color-ink-subtle)]',
} as const
