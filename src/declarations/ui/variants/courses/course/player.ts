import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

// Box of the app (frosted card, border, shadow), greyed a little for the words of a course
export const COURSE_PANEL =
  'rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface bg-[color-mix(in_srgb,var(--color-surface-sunken)_40%,var(--color-surface))]'

/**
 * Reader of one course
 * @type {Record<string, string>}
 */

export const COURSE_PLAYER = {
  page: 'mx-auto flex w-full max-w-6xl flex-col gap-8',
  back: 'inline-flex items-center gap-2 self-start text-sm font-semibold text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)] lg:hidden',
  // One chapter at a time
  stage: 'flex min-w-0 flex-col gap-10',
  // Screen and its footer
  body: 'flex flex-col gap-16',
  // Screen on display, anchored at the top so writing never moves it
  step: 'flex min-h-[55dvh] shrink-0 flex-col justify-start gap-8',
  // A wide gap between two subjects
  blocks: 'flex flex-col gap-16',
  // Reading column of an ordinary block
  column: 'mx-auto w-full max-w-4xl text-lg',
  // Words take the whole width of the page
  lead: 'w-full',
  // A box with a figure on its corner
  beside: 'relative flex flex-col gap-6 lg:block',
  // Back on the left, on to the next on the right, what is missing under both
  foot: 'flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[var(--color-border)] pt-6 pb-6',
  footGlyph: 'size-4',
  footHint: 'basis-full text-center text-sm text-[var(--color-ink-subtle)]',
} as const

/**
 * Read-only blocks of a chapter
 * @type {Record<string, string>}
 */

export const COURSE_READ = {
  text: 'text-xl leading-relaxed',
  // A subject: a heading, then its words
  section: 'flex flex-col gap-4',
  heading: 'text-2xl font-bold tracking-tight',
  // A subject's words on a quiet panel
  panel: `flex flex-col gap-8 ${COURSE_PANEL} p-5 sm:p-6`,
  // Note: a quiet panel, a chip for the glyph, a property title
  callout: `flex items-start gap-4 ${COURSE_PANEL} p-5 sm:p-6`,
  calloutChip:
    'grid size-10 shrink-0 place-items-center rounded-[var(--radius-lg)] bg-[var(--color-surface-raised)] shadow-[var(--shadow-sm)]',
  // Inside a panel: smaller, a touch darker than the panel around it
  calloutNested:
    'gap-3 bg-[color-mix(in_srgb,var(--color-ink)_5%,color-mix(in_srgb,var(--color-surface-sunken)_40%,var(--color-surface)))] p-4 sm:p-4',
  calloutChipNested: 'size-8',
  calloutTextNested: 'text-base',
  calloutIcon: 'size-5',
  // Chapters of the course, listed
  plan: 'flex flex-col gap-4',
  planTitle: 'text-xl font-bold tracking-tight',
  planList: 'flex flex-col gap-2',
  planItem: 'flex items-baseline gap-4 text-lg font-semibold',
  planIndex: 'w-6 shrink-0 text-base font-bold tabular-nums text-[var(--color-ink-subtle)]',
  calloutBody: 'flex min-w-0 flex-col gap-1.5',
  calloutTitle: `${PROPERTY_LABEL} pt-1`,
  calloutText: 'text-lg leading-relaxed text-[var(--color-ink-subtle)]',
  ask: 'flex flex-col gap-6',
  askPrompt: 'text-2xl font-bold tracking-tight',
  askActions: 'flex flex-wrap gap-3',
  // Aside under the buttons, no panel of its own
  askNote: 'text-base text-[var(--color-ink-subtle)]',
  steps: 'flex flex-col',
  stepsTitle: 'mb-4 text-lg font-bold tracking-tight',
  step: 'relative flex gap-5 pb-8 last:pb-0',
  stepRail: 'absolute top-11 bottom-0 left-[1.1875rem] w-0.5 bg-[var(--color-border-strong)]',
  stepNode:
    'relative z-[1] flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-600)] font-bold text-[var(--color-on-brand)] tabular-nums shadow-[var(--shadow-sm)]',
  stepBody: 'flex min-w-0 flex-col gap-1 pt-1.5',
  stepTitle: 'text-base font-bold tracking-tight',
  caption: `flex items-center justify-between gap-3 ${PROPERTY_LABEL}`,
  figure: 'flex flex-col gap-2',
} as const

/**
 * Screen closing a course
 * @type {Record<string, string>}
 */

export const COURSE_COMPLETE = {
  wrap: 'flex flex-col items-center gap-8 py-10 text-center',
  // The name of the course
  card: 'relative flex max-w-full items-center gap-4 rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface px-6 py-5 shadow-[var(--shadow-md)]',
  mark: 'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-success)] text-[var(--color-on-media)]',
  markIcon: 'h-6 w-6',
  name: 'relative text-lg font-bold tracking-tight text-balance sm:text-2xl',
  strike: 'course-strike absolute top-1/2 left-0 h-0.5 w-full origin-left bg-[var(--color-ink)]',
  title: 'course-bravo max-w-xl text-2xl font-bold tracking-tight text-balance sm:text-3xl',
  // Bubble that pops in last
  bubble:
    'course-bubble relative flex max-w-md items-center gap-3 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-info-soft)] px-5 py-3 text-sm font-semibold text-[var(--color-info)] shadow-[var(--shadow-sm)]',
  bubbleTail:
    'absolute -top-1.5 left-8 h-3 w-3 rotate-45 border-t border-l border-[var(--color-border)] bg-[var(--color-info-soft)]',
} as const
