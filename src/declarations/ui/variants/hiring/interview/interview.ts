import { COURSE_PANEL } from '@/declarations/ui/variants/courses/course/player'

/**
 * Interview run on one candidate
 * @type {Record<string, string>}
 */

export const INTERVIEW = {
  // Creator mark top left, part wording over a dark fade at the bottom of the banner
  // Phones drop the banner, the mark stands alone and centred
  mobileMark: 'flex shrink-0 justify-center pt-2 lg:hidden',
  mobileMarkImage: 'h-12 w-auto max-w-[60%] object-contain',
  mobileName: 'text-section font-bold',
  figureTop: 'absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-black/35 to-transparent',
  figureMark: 'absolute top-6 left-6 h-12 w-auto max-w-[45%] object-contain object-left',
  figureName: 'absolute top-6 right-6 left-6 text-section font-bold text-white',
  figureFade:
    'absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/90 via-black/60 to-transparent',
  figureHead: 'absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 text-white',
  figureKicker: 'text-xs font-bold tracking-wide text-white/70 uppercase',
  figureTitle: 'text-3xl font-bold tracking-tight',
  figureLead: 'text-sm leading-relaxed text-white/85',
  part: 'flex flex-col gap-4 pt-2',
  crumbsRow:
    'flex justify-center lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-4',
  crumbsTrail: 'col-start-2 hidden min-w-0 justify-self-center lg:block',
  minutes:
    'hidden items-center gap-2 justify-self-start text-sm lg:flex font-semibold text-[var(--color-ink-subtle)]',
  formalSwitch:
    'flex items-center gap-2.5 lg:col-start-3 lg:justify-self-end text-sm font-semibold text-[var(--color-ink-subtle)]',
  speech: 'flex flex-col gap-3 text-base leading-relaxed',
  speechAside: 'text-sm text-[var(--color-ink-subtle)] italic',
  folds: `flex flex-col ${COURSE_PANEL} px-5 py-1`,
  foldChosen: 'flex flex-col gap-4 py-3',
  card: `flex flex-col gap-4 ${COURSE_PANEL} p-5`,
  promptMandatory: 'text-[var(--color-danger)]',
  cardSkipped: 'opacity-55',
  head: 'flex items-start gap-4',
  // Wash hugs the question itself, padding offset so nothing moves
  ask: 'flex items-start gap-4 rounded-[var(--radius-md)] -mx-3 px-3 py-2 transition-colors',
  askBody: 'flex min-w-0 flex-1 flex-col gap-1',
  askSub: 'text-base leading-snug font-semibold',
  asks: 'flex flex-col gap-1',
  headBody: 'flex min-w-0 flex-1 flex-col gap-1',
  when: 'text-xs font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  prompt: 'text-lg leading-snug font-bold tracking-tight',
  promptSkipped: 'line-through decoration-[var(--color-border-strong)]',
  actions: 'flex shrink-0 items-center gap-1',
  liked: 'text-[var(--color-success)]',
  disliked: 'text-[var(--color-danger)]',
  neutral: 'text-[var(--color-ink-subtle)]',
  faded: 'opacity-35',
  glyph:
    'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-[opacity,transform] hover:scale-110 focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:outline-none disabled:cursor-not-allowed disabled:hover:scale-100',
  glyphOn: 'scale-110',
  glyphSize: 'h-6 w-6',
  glyphSkip: 'text-[var(--color-ink-subtle)] hover:text-[var(--color-ink)]',
  cardLike:
    'bg-linear-to-r from-[color-mix(in_srgb,var(--color-success)_22%,var(--color-surface-raised))] via-[color-mix(in_srgb,var(--color-success)_7%,var(--color-surface-raised))] to-[var(--color-surface-raised)]',
  cardDislike:
    'bg-linear-to-r from-[color-mix(in_srgb,var(--color-danger)_22%,var(--color-surface-raised))] via-[color-mix(in_srgb,var(--color-danger)_7%,var(--color-surface-raised))] to-[var(--color-surface-raised)]',
  cardNeutral:
    'bg-linear-to-r from-[color-mix(in_srgb,var(--color-ink-subtle)_22%,var(--color-surface-raised))] via-[color-mix(in_srgb,var(--color-ink-subtle)_7%,var(--color-surface-raised))] to-[var(--color-surface-raised)]',
  // Same frame as the welcome chat, under the drawer layer
  frame:
    'overlay-enter fixed inset-0 z-40 flex flex-col gap-3 overflow-hidden bg-[image:var(--gradient-page)] p-[var(--tour-inset)] max-md:pb-[calc(var(--shell-dock-clearance)+var(--tour-inset))] lg:block lg:p-0',
  contentWide: 'max-w-5xl',
  content: 'relative mx-auto flex w-full max-w-3xl flex-col gap-8',
  // Small trail above the title, out of the flow so nothing moves
  crumbs:
    'flex max-w-full items-center justify-center gap-1.5 text-sm text-[var(--color-ink-subtle)]',
  crumb: 'truncate transition-colors hover:text-[var(--color-ink)]',
  crumbCurrent: 'font-semibold text-[var(--color-ink)]',
  crumbSeparator: 'shrink-0 opacity-60',
  intro: 'flex flex-col gap-10',
  introHead: 'flex flex-col items-start gap-4',
  introText: `${COURSE_PANEL} p-6 text-lg leading-relaxed`,
  guide: 'grid gap-4 md:grid-cols-3',
  guideList: 'flex flex-col gap-1.5',
  guideItem: 'flex items-center gap-3 text-sm whitespace-nowrap',
  guideBox: `flex flex-col gap-3 ${COURSE_PANEL} p-5`,
  guideDemo: 'flex h-12 items-center gap-1',
  guideTitle: 'text-lg font-bold tracking-tight',
  guideText: 'text-sm leading-relaxed text-[var(--color-ink-subtle)]',
  guideNote:
    'flex-1 rounded-[var(--radius-md)] bg-[var(--color-surface-sunken)] px-3 py-2 text-sm text-[var(--color-ink-subtle)]',
  // Scrolled content slips under a blurred strip holding the buttons
  scrollPad: 'pb-32',
  footerZone: 'pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end',
  footerBlur:
    'absolute inset-0 backdrop-blur-md [mask-image:linear-gradient(to_top,black_50%,transparent)] bg-[color-mix(in_srgb,var(--color-page)_60%,transparent)]',
  footer:
    'pointer-events-auto relative mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-5 pt-8 pb-5 sm:px-10 lg:px-14',
  reviewRow: 'flex items-start gap-3 rounded-[var(--radius-md)] px-3 py-2 text-sm',
  reviewNote: 'text-xs text-[var(--color-ink-subtle)]',
  tally: 'flex min-h-0 flex-col gap-1',
  tallyItem: 'flex min-h-0 shrink-0 flex-col',
  tallyItemOpen: 'flex-1 shrink',
  tallyHead:
    'flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-left text-sm font-bold transition-colors hover:bg-[var(--color-surface-sunken)]',
  tallyList: 'flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto py-1',
  verdicts: 'grid shrink-0 grid-cols-3 gap-2',
  verdict:
    'flex cursor-pointer items-center justify-center rounded-[var(--radius-lg)] border border-[var(--color-border)] px-2 py-3 text-sm font-bold transition-[border-color,box-shadow] hover:border-[var(--color-border-strong)] disabled:cursor-not-allowed',
  verdictOn: {
    LIKE: 'border-[var(--color-success)] bg-[var(--color-success)] text-white shadow-[var(--shadow-sm)]',
    NEUTRAL:
      'border-[var(--color-ink-subtle)] bg-[var(--color-ink-subtle)] text-white shadow-[var(--shadow-sm)]',
    DISLIKE:
      'border-[var(--color-danger)] bg-[var(--color-danger)] text-white shadow-[var(--shadow-sm)]',
  },

  partTitle: 'text-3xl font-bold tracking-tight',
  covered: 'text-sm text-[var(--color-ink-subtle)] italic',
  empty: 'py-10 text-center text-sm text-[var(--color-ink-subtle)] italic',
} as const
