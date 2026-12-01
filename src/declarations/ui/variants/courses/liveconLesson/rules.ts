import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'
import { COURSE_PANEL } from '@/declarations/ui/variants/courses/course/player'

// A Livecon level laid over the edge of a box, floating
const LEVEL_BADGE =
  'flex items-center gap-3 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] font-bold tracking-tight shadow-[var(--shadow-float)]'

/**
 * Table of what the moderation does at each level
 * @type {Record<string, string>}
 */

export const COURSE_RULES = {
  rows: 'flex flex-col pt-4',
  row: 'relative',
  // The level laid over the top edge of its box
  badge: `absolute top-0 left-6 z-10 -translate-y-1/2 ${LEVEL_BADGE} py-2 pr-5 pl-3 text-lg`,
  badgeIcon: 'size-8 shrink-0',
  // A role label, tinted, over the top edge
  roleBadge:
    'absolute top-0 left-6 z-10 -translate-y-1/2 rounded-full border border-[var(--color-border)] px-5 py-2 text-lg font-bold tracking-tight shadow-[var(--shadow-float)]',
  card: `${COURSE_PANEL} px-6 pt-9 pb-6`,
  text: 'text-lg leading-relaxed',
  // One box, shown once scrolled to
  item: 'flex flex-col not-first:mt-16 md:not-first:mt-0',
  box: 'relative w-full transition-[opacity,translate] duration-[var(--motion-duration-slow)] md:w-[55%]',
  boxHidden: 'translate-y-6 opacity-0',
  left: 'items-start',
  center: 'items-center',
  right: 'items-end',
  // Dashed curve from the box above to this one, ending in an arrow clear of both
  link: 'relative hidden h-44 w-full text-[var(--color-ink-subtle)] transition-opacity duration-[var(--motion-duration-slow)] md:block',
  linkPath: 'fill-none stroke-current stroke-2 [stroke-dasharray:3_9] [stroke-linecap:round]',
  linkArrow: 'absolute top-[80%] size-4 -translate-x-1/2 fill-none stroke-current stroke-2',
  linkHidden: 'opacity-0',
} as const

/**
 * One offence handled harder at each level
 * @type {Record<string, string>}
 */

export const COURSE_COMPARE = {
  root: 'flex w-full flex-col gap-4',
  rootBox: `mx-auto max-w-5xl ${COURSE_PANEL} p-5 sm:p-7`,
  offense: `${PROPERTY_LABEL} text-[var(--color-ink-subtle)]`,
  columns: 'grid grid-cols-1 gap-4 md:grid-cols-3',
  column:
    'flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-5 shadow-[var(--shadow-sm)]',
  head: 'flex items-center gap-3',
  icon: 'size-8 shrink-0',
  name: 'text-lg font-bold tracking-tight',
  tiers: 'flex flex-col',
  tier: 'flex flex-col gap-2 border-t border-[var(--color-border)] py-3',
  tierLabel: `${PROPERTY_LABEL} text-[var(--color-ink-subtle)]`,
  measures: 'flex flex-wrap gap-2',
} as const

/**
 * The sanctions box of the panel, its table hardening as the Livecon falls
 * @type {Record<string, string>}
 */

export const COURSE_SANCTIONBOX = {
  root: 'flex w-full flex-col gap-6',
  // Box of its own, when it is not inside the box of a subject
  rootBox: `mx-auto max-w-5xl ${COURSE_PANEL} p-5 sm:p-7`,
  title: 'flex min-w-0 flex-col gap-3',
  label: `${PROPERTY_LABEL} text-[var(--color-ink-subtle)]`,
  offense: 'text-xl font-bold tracking-tight text-balance',
  example: 'w-fit max-w-full overflow-hidden rounded-[var(--radius-md)]',
  // The table, with the Livecon laid over its top edge
  stage: 'relative pt-9',
  table:
    'flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-5 pt-14 pb-2 shadow-[var(--shadow-sm)] sm:px-6',
  tableHead:
    'grid grid-cols-1 gap-x-6 border-b border-[var(--color-border)] pb-3 sm:grid-cols-[10rem_minmax(0,1fr)]',
  // Every level stacked in one place, the one in force shown
  badges:
    'absolute top-0 right-5 grid cursor-pointer rounded-full text-left focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] sm:right-6',
  badge: `col-start-1 row-start-1 ${LEVEL_BADGE} py-2.5 pr-6 pl-3.5 text-xl transition-[opacity,scale] duration-[var(--motion-duration-slow)] ease-[var(--motion-ease-spring)]`,
  badgeHidden: 'pointer-events-none scale-75 opacity-0',
  badgeIcon: 'size-10 shrink-0',
  // Every level's rows stacked in one place: the table keeps the height of the longest
  rows: 'grid',
  rowsHidden: 'invisible',
  row: 'course-rung-in grid grid-cols-1 gap-x-6 gap-y-2 border-t border-[var(--color-border)] py-4 first:border-t-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center',
  column: `${PROPERTY_LABEL} text-[var(--color-ink-subtle)]`,
  measures: 'flex flex-wrap gap-2',
} as const
