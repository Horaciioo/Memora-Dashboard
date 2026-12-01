import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'
import { SECTION_STYLES } from '@/declarations/ui/variants/surfaces'

/**
 * Sanction panel
 * @type {Record<string, string>}
 */

export const SANCTION_PANEL = {
  wrapper: 'mx-auto flex w-full max-w-6xl flex-col gap-10',
  toolbar: 'flex flex-wrap items-center justify-center gap-3',
  // One gravity
  group: 'flex flex-col gap-4',
  groupHead: 'flex items-center gap-4',
  groupTitle: `${PROPERTY_LABEL} text-[var(--accent)]`,
  groupRule: 'h-px flex-1 bg-[var(--color-border)]',
  grid: 'grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4',
  // Raised box with a gravity edge
  card: 'group relative flex min-h-24 w-full sm:min-h-28 flex-col items-start justify-between gap-4 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] py-4 pr-4 pl-5 text-left shadow-[var(--shadow-sm)] transition-[transform,box-shadow,border-color] duration-[var(--motion-duration-moderate)] before:absolute before:inset-y-0 before:left-0 before:w-1.5 before:bg-[var(--accent)] hover:-translate-y-0.5 hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-md)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] motion-reduce:transition-none',
  cardName: 'text-body leading-snug font-bold tracking-tight text-balance',
  cardInput:
    'w-full rounded-[var(--radius-sm)] bg-[var(--color-surface)] px-2 py-1 text-body font-bold tracking-tight outline-none ring-2 ring-[var(--color-pick)]',
  cardFoot: 'flex w-full flex-col gap-1',
  cardStep: 'flex flex-wrap items-center gap-x-2 text-xs font-semibold',
  cardMuted: 'flex items-center gap-1.5 text-xs text-[var(--color-ink-subtle)] italic',
  cardIcon: 'h-3.5 w-3.5 shrink-0',
  empty: 'text-center text-sm text-[var(--color-ink-subtle)] italic',
} as const

/**
 * Legend of the measures
 * @type {Record<string, string>}
 */

export const SANCTION_LEGEND = {
  root: 'flex flex-col gap-3',
  title: PROPERTY_LABEL,
  list: 'flex flex-wrap gap-2',
  item: 'rounded-[var(--radius-sm)] bg-[color-mix(in_srgb,var(--accent)_72%,black)] px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white/95',
} as const

/**
 * One offence opened in full
 * @type {Record<string, string>}
 */

export const OFFENSE_SHEET = {
  body: 'drawer-section-enter flex flex-col gap-8',
  column: 'flex min-w-0 flex-col gap-8',
  properties: 'grid grid-cols-2 gap-5',
  property: 'flex flex-col gap-1.5',
  propertyValue: 'text-sm font-bold',
  // Same well as a task description
  summary: SECTION_STYLES.well,
  block: 'flex flex-col gap-3',
  label: PROPERTY_LABEL,
  placeholder: 'text-sm text-[var(--color-ink-subtle)] italic',
  ladder: 'flex flex-col',
  rung: 'relative flex gap-3 pb-4 pl-7 last:pb-0',
  rungRail: 'absolute top-2 bottom-0 left-[9px] w-0.5 bg-[var(--color-border)]',
  rungDot:
    'absolute top-1 left-0 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--color-border-strong)] bg-[var(--color-surface-raised)] font-[family-name:var(--font-mono)] text-micro font-bold',
  rungBody: 'flex min-w-0 flex-1 flex-col gap-2',
  rungCondition: 'text-sm font-bold',
  measures: 'flex flex-wrap gap-1.5',
  // Pastel ground
  measure: 'rounded-[var(--radius-sm)] px-2 py-0.5 text-xs font-semibold text-[var(--color-ink)]',
  command:
    'flex items-center justify-between gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] py-1 pr-1 pl-3',
  commandText: 'min-w-0 truncate font-[family-name:var(--font-mono)] text-xs',
  how: 'text-xs text-[var(--color-ink-subtle)]',
  warning:
    'flex items-start justify-between gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-sm',
  actions: 'flex flex-wrap items-center gap-2',
} as const
