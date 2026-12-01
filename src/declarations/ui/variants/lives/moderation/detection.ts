/**
 * Detection tab of an offence
 * @type {Record<string, string>}
 */

export const DETECTION_PANEL = {
  lead: 'text-sm leading-relaxed text-[var(--color-ink-subtle)]',
  chips: 'flex flex-wrap gap-2',
  chip: 'inline-flex min-h-11 items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] pl-3 text-sm font-semibold md:min-h-8 md:pl-2.5',
  chipPlain: 'pr-3 md:pr-2.5',
  chipRemove:
    'flex min-h-11 min-w-11 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)] md:min-h-8 md:min-w-8',
  chipIcon: 'h-3.5 w-3.5',
  entry: 'flex items-center gap-2',
  entryField: 'min-w-0 flex-1',
  // A chat line
  lines: 'flex flex-col gap-2',
  line: 'flex items-start justify-between gap-2 rounded-[var(--radius-md)] border bg-[var(--color-surface)] py-1 pl-3 font-[family-name:var(--font-mono)] text-xs break-words',
  lineText: 'min-w-0 flex-1 py-1.5',
  moderate: 'border-[var(--color-danger)]',
  tolerate: 'border-[var(--color-border-strong)]',
  tester:
    'flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4',
  verdict: 'flex flex-col gap-2',
  verdictNote: 'text-xs text-[var(--color-ink-subtle)]',
} as const
