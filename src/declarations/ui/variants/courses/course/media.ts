import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Key points
 * @type {Record<string, string>}
 */

export const COURSE_FIGURE = {
  keypoints: 'flex flex-col gap-4',
  keypointsTitle: 'text-lg font-bold tracking-tight',
  keypointsGrid: 'grid grid-cols-1 gap-4 sm:grid-cols-3',
  keypoint:
    'course-pop flex flex-col gap-3 rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface p-5 shadow-[var(--shadow-sm)]',
  disc: 'flex h-12 w-12 shrink-0 items-center justify-center rounded-full',
  discIcon: 'h-6 w-6',
  keypointTitle: 'text-base font-bold tracking-tight',
  keypointBody: 'text-sm leading-relaxed text-[var(--color-ink-subtle)]',
  diagram: 'flex flex-col gap-5',
  diagramTitle: 'text-lg font-bold tracking-tight',
  diagramTrack:
    'flex flex-col items-stretch gap-3 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:flex-row sm:items-start sm:gap-2',
  diagramNode:
    'course-pop flex min-w-0 flex-1 flex-row items-center gap-3 sm:flex-col sm:text-center',
  diagramLabel: 'text-sm leading-snug font-bold text-balance',
  diagramNote: 'text-xs leading-snug text-[var(--color-ink-subtle)]',
  diagramLink:
    'course-pop flex shrink-0 items-center justify-center self-center text-[var(--color-ink-subtle)] rotate-90 sm:mt-4 sm:rotate-0',
  diagramCaption: 'text-center text-xs text-[var(--color-ink-subtle)]',
  compare: 'flex flex-col gap-4',
  compareTitle: 'text-lg font-bold tracking-tight',
  compareGrid: 'grid grid-cols-1 gap-4 sm:grid-cols-2',
  compareSide: 'flex flex-col gap-3 rounded-[var(--radius-xl)] border-2 p-5',
  compareGood: 'border-[var(--color-success)] bg-[var(--color-success-soft)]',
  compareBad: 'border-[var(--color-danger)] bg-[var(--color-danger-soft)]',
  compareHead: 'flex items-center gap-2 text-sm font-bold tracking-wide uppercase',
  compareList: 'flex flex-col gap-2 text-sm leading-snug',
  compareItem: 'flex gap-2',
} as const

/**
 * Guided demonstration of the moderator view
 * @type {Record<string, string>}
 */

export const COURSE_DEMO = {
  wrap: 'flex flex-col gap-3',
  head: 'flex items-center justify-between gap-3',
  title: 'text-lg font-bold tracking-tight',
  count: PROPERTY_LABEL,
  stage: 'grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_13rem]',
  chat: 'min-w-0',
  tools:
    'flex flex-col gap-2 rounded-[var(--radius-lg)] bg-[var(--twitch-background)] p-3 text-[var(--twitch-text)] shadow-[var(--shadow-md)]',
  toolsYoutube: 'bg-[var(--youtube-background)] text-[var(--youtube-text)]',
  toolsTitle: 'text-xs font-bold tracking-wide text-[var(--twitch-muted)] uppercase',
  tool: 'flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-on-media)]/15 px-3 py-2 text-sm font-semibold transition-colors',
  toolOn: 'demo-pulse border-[var(--color-on-media)] bg-[var(--color-on-media)]/15',
  toolDim: 'opacity-55',
  toolIcon: 'h-4 w-4 shrink-0',
  lineFocus: 'demo-focus',
  lineDeleted: 'demo-deleted',
  tag: 'demo-tag-in ml-2 inline-block rounded-[3px] px-1.5 py-px align-middle font-[family-name:var(--font-mono)] text-micro leading-none font-bold text-[var(--color-on-accent)] uppercase',
  tagWarn: 'bg-[var(--color-caution)]',
  tagTimeout: 'bg-[var(--color-info)]',
  tagBan: 'bg-[var(--color-danger)]',
  composer:
    'flex items-center gap-2 border-t border-[var(--color-on-media)]/10 px-3 py-2.5 font-[family-name:var(--font-mono)] text-sm',
  composerText: 'demo-type overflow-hidden whitespace-nowrap',
  coach:
    'flex items-start gap-3 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-info-soft)] p-4 text-sm leading-relaxed text-[var(--color-ink)]',
  coachDisc:
    'flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-info)] text-[var(--color-on-media)]',
  controls: 'flex flex-wrap items-center gap-3',
  dots: 'flex flex-1 items-center gap-1.5',
  dot: 'h-1.5 w-6 rounded-full bg-[var(--color-border-strong)] transition-colors duration-[var(--motion-duration-panel)]',
  dotOn: 'bg-[var(--color-info)]',
} as const
