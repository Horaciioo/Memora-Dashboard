import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Catalogue of interactive courses: a stage for the course in focus and a carousel to pick from
 * @type {Record<string, string>}
 */

export const COURSE_CATALOG = {
  page: 'mx-auto flex w-full max-w-6xl flex-col gap-10',
  group: 'flex flex-col gap-6',
  title: 'text-2xl font-bold tracking-tight sm:text-3xl',
  // Stage of the selected course: photo alone on top, words and progress below
  stage:
    'relative isolate flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface shadow-[var(--shadow-md)]',
  stagePhoto: 'size-full object-cover',
  stageBand: 'relative block h-40 overflow-hidden sm:h-52',
  stageShade:
    'absolute inset-0 bg-gradient-to-t from-[color-mix(in_oklab,var(--color-media-shade)_55%,transparent)] to-transparent',
  stageTop: 'absolute top-4 left-4 flex flex-wrap items-center gap-2',
  stageSurface: `flex items-center gap-2 rounded-[var(--radius-full)] bg-[color-mix(in_oklab,var(--color-media-shade)_55%,transparent)] px-3 py-1 ${PROPERTY_LABEL} text-[var(--color-on-media)]`,
  stageBody: 'grid grid-cols-1 gap-6 p-5 sm:p-7 md:grid-cols-[minmax(0,1fr)_20rem] md:gap-10',
  stageText: 'flex min-w-0 flex-col gap-3',
  stageKicker: `${PROPERTY_LABEL} text-[var(--color-ink-subtle)]`,
  stageName: 'text-2xl leading-tight font-bold tracking-tight text-balance sm:text-3xl',
  stageSummary: 'max-w-2xl text-body leading-relaxed text-[var(--color-ink-subtle)]',
  stageSide: 'flex flex-col gap-4 md:border-l md:border-[var(--color-border)] md:pl-8',
  stageProgress: 'flex flex-col gap-2',
  stageProgressLabel: `${PROPERTY_LABEL} text-[var(--color-ink-subtle)]`,
  stageProgressValue: 'text-body font-bold tabular-nums',
  stageMeta:
    'flex flex-wrap gap-x-4 gap-y-1 text-caption font-semibold text-[var(--color-ink-subtle)]',
  stageSteps: 'flex gap-1',
  stageStep: 'h-1.5 flex-1 rounded-full bg-[var(--color-border-strong)]',
  stageStepDone: 'bg-[var(--color-ink)]',
  stageAction:
    'inline-flex items-center justify-center gap-2 rounded-[var(--radius-full)] bg-[var(--color-brand-600)] px-5 py-2.5 text-body font-bold text-[var(--color-on-brand)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
  actionIcon: 'size-4 transition-transform group-hover:translate-x-0.5',
  // Heading of a group, with what it is for
  groupLead: 'text-body text-[var(--color-ink-subtle)]',
  // Carousel
  carouselHead: 'flex items-center justify-between gap-4',
  carouselArrows: 'flex gap-2',
  arrow:
    'flex size-10 items-center justify-center rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-hover)] disabled:opacity-35 disabled:hover:bg-[var(--color-surface-raised)]',
  arrowIcon: 'size-4',
  track:
    '-mx-3 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth scroll-px-3 px-3 pt-3 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
  tile: 'group relative flex w-72 shrink-0 snap-start flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface text-left transition-[transform,box-shadow] duration-[var(--motion-duration-panel)] ease-[var(--motion-ease-spring)] hover:shadow-[var(--shadow-lg)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] active:scale-[0.98] sm:w-[22rem]',
  // Not clickable: the visit, or a course not open yet
  tileInert: 'cursor-default hover:shadow-none active:scale-100 [&_img]:group-hover:scale-100',
  tileUnavailable: 'cursor-not-allowed opacity-55 grayscale',
  tileSelected:
    'ring-2 ring-[var(--color-brand-600)] ring-offset-2 ring-offset-[var(--color-page)] shadow-[var(--shadow-lg)]',
  infoList: 'flex flex-col gap-2',
  infoLine: 'flex items-center gap-2.5 text-caption font-semibold',
  infoBullet: 'size-3 shrink-0 text-[var(--color-brand-600)]',
  tileDoneCard: 'bg-[var(--color-surface-sunken)]',
  tilePhoto: 'relative block aspect-[4/3] overflow-hidden',
  tileImage:
    'size-full object-cover transition-transform duration-[var(--motion-duration-slow)] group-hover:scale-110',
  tileImageDone: 'grayscale',
  tileShade: 'absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent',
  tileSurfaceIcon: 'size-4',
  // Title over the foot of the banner
  tileTitle:
    'absolute inset-x-0 bottom-0 p-4 text-body leading-snug font-bold tracking-tight text-balance text-[var(--color-on-media)]',
  tileBody: 'flex flex-1 flex-col gap-3 p-4',
  tileState: 'mt-auto text-caption font-bold text-[var(--color-ink)]',
  tileDone: 'text-[var(--color-ink-subtle)]',
  // Specialisation waiting for its period
  tileLocked:
    'group relative flex w-64 shrink-0 snap-start cursor-not-allowed flex-col overflow-hidden rounded-[var(--radius-xl)] border-2 border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-sunken)] sm:w-[22rem]',
  lockedBanner:
    'relative flex aspect-[4/3] items-center justify-center gap-3 bg-[var(--color-border)]',
  lockedGlyph: 'size-11 drop-shadow-[var(--shadow-sm)]',
  lockedBody: 'flex flex-1 flex-col justify-center gap-3 p-4',
  lockedName: 'text-body font-bold tracking-widest text-[var(--color-ink-subtle)]',
} as const

/**
 * Bubble announcing new courses, floating beside the page
 * @type {Record<string, string>}
 */

export const COURSE_UNLOCK = {
  root: 'surface-enter fixed right-6 bottom-6 z-[60] flex w-[min(22rem,calc(100vw-3rem))] flex-col gap-3 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-5 shadow-[var(--shadow-lg)]',
  head: 'flex items-start gap-3',
  glyph: 'size-8 shrink-0 text-[var(--color-ink-accent)]',
  title: 'min-w-0 flex-1 text-body leading-snug font-bold tracking-tight',
  close:
    'flex size-7 shrink-0 items-center justify-center rounded-[var(--radius-full)] text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  closeIcon: 'size-4',
  text: 'text-sm text-[var(--color-ink-subtle)]',
  action:
    'self-start rounded-[var(--radius-full)] bg-[var(--color-brand-600)] px-5 py-2.5 text-sm font-bold text-[var(--color-on-brand)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
} as const

/**
 * Chapters listed in the left sidebar while a course is open
 * @type {Record<string, string>}
 */

export const COURSE_RAIL = {
  wrap: 'flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto',
  back: 'flex items-center gap-2 rounded-[var(--radius-md)] px-2 py-2 text-sm font-semibold transition-colors hover:bg-[var(--color-hover)]',
  head: 'flex flex-col gap-1 px-2',
  surface: `flex items-center gap-2 ${PROPERTY_LABEL}`,
  name: 'text-base leading-snug font-bold text-balance',
  // Plain line through the course, solid as it is read
  list: 'relative flex flex-col gap-1 pr-3 pl-5',
  track: 'absolute inset-y-3 left-1 w-px bg-[var(--color-border-strong)]',
  trackFill:
    'absolute inset-x-0 top-0 w-px bg-[var(--color-ink-accent)] transition-[height] duration-[var(--motion-duration-panel)] ease-[var(--motion-ease-out)]',
  item: 'relative flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-left text-sm font-medium',
  itemOpen: 'cursor-pointer transition-colors hover:bg-[var(--color-hover)]',
  itemLocked: 'cursor-not-allowed text-[var(--color-ink-subtle)]',
  itemNow: 'font-bold',
  // Chapter number
  index:
    'relative grid size-6 shrink-0 place-items-center rounded-[var(--radius-sm)] text-caption font-bold tabular-nums',
  indexDone: 'text-[var(--color-ink-subtle)]',
  indexNow: 'text-[var(--color-ink)]',
  // Box of the screen being read, swells and fades away
  ping: 'course-echo absolute inset-0 rounded-[var(--radius-sm)] bg-[var(--color-ink)]',
  indexNext: 'text-[var(--color-ink-subtle)]',
  title: 'min-w-0 leading-snug',
  titleNow: 'font-bold',
  // Screens under the open chapter, one segment each
  steps: 'mt-1 mb-2 ml-3 flex flex-col gap-0.5',
  stepItem:
    'flex items-center gap-2 rounded-[var(--radius-sm)] px-3 py-1 text-left text-xs font-medium text-[var(--color-ink-subtle)]',
  stepOpen:
    'cursor-pointer transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  stepNow: 'font-bold text-[var(--color-ink)]',
  stepLocked: 'cursor-not-allowed opacity-60',
  stepNumber:
    'relative grid h-5 w-8 shrink-0 place-items-center rounded-[var(--radius-sm)] text-[0.6875rem] font-semibold tabular-nums',
  stepNumberDone: 'text-[var(--color-ink-subtle)]',
  stepNumberNow:
    'bg-[var(--color-surface-raised)] text-[var(--color-ink)] ring-1 ring-[var(--color-ink)]',
} as const
