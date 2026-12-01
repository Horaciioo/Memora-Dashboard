import { NEST_QUOTE_COMPACT } from '@/declarations/ui/nest'

/**
 * Suggestion window
 * @type {Record<string, string>}
 */

export const MODVIEW_SUGGEST = {
  list: 'flex flex-col gap-2',
  card: 'flex flex-col gap-2 rounded-[var(--radius-lg)] bg-[var(--twitch-head)] p-3',
  who: 'cursor-pointer self-start text-xs font-bold uppercase hover:underline',
  tag: 'shrink-0 text-xs font-bold',
  why: 'min-w-0 font-semibold',
  quote: `${NEST_QUOTE_COMPACT} text-sm leading-snug break-words`,
  divider: 'h-px bg-[color-mix(in_oklab,var(--color-ink)_22%,transparent)]',
  verdictBlock: 'flex min-w-0 flex-col gap-0.5',
  verdict: 'flex items-baseline gap-2 text-sm leading-tight text-[var(--color-ink)]',
  step: 'text-micro text-[var(--twitch-muted)] italic',
  command:
    'font-[family-name:var(--font-mono)] text-xs text-[var(--twitch-muted)] break-words select-all',
  none: 'text-xs text-[var(--color-ink-subtle)] italic',
  actions: 'grid grid-cols-4 gap-1',
  talk: 'h-7 min-h-0 w-full',
  watch: 'h-7 min-h-0 w-full',
  accept: 'h-7 min-h-0 w-full !text-[var(--color-success)]',
  refuse: 'h-7 min-h-0 w-full !text-[var(--color-danger)]',
  // Chat around the message, as Twitch shows it
  thread:
    'flex max-h-64 flex-col overflow-y-auto rounded-[var(--radius-md)] bg-[var(--color-surface)] py-1',
  more: 'cursor-pointer px-3 py-1 text-left text-xs font-semibold text-[var(--twitch-muted)] hover:underline',
  line: 'px-3 py-0.5 text-sm leading-relaxed [overflow-wrap:anywhere]',
  lineLit: 'bg-[color-mix(in_oklab,var(--color-caution)_18%,transparent)]',
  lineTime: 'mr-1.5 text-xs text-[var(--twitch-muted)] tabular-nums',
  lineName: 'font-bold',
  lineGone: 'text-[var(--color-ink-subtle)] line-through',
  threadEmpty: 'px-3 py-1 text-xs text-[var(--color-ink-subtle)] italic',
} as const
