import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'
import { COURSE_PANEL } from '@/declarations/ui/variants/courses/course/player'
import { COURSE_FLOAT } from '@/declarations/ui/variants/courses/lessons/float'

/**
 * Guided tour of the Mod View
 * @type {Record<string, string>}
 */

export const COURSE_TOUR = {
  root: 'course-wide flex flex-col gap-5 py-12',
  // Instructions heading the list they are about, on a panel
  intro: `${COURSE_PANEL} p-4 text-sm leading-relaxed`,
  layout: 'grid grid-cols-1 gap-5 lg:grid-cols-[18rem_minmax(0,1fr)]',
  list: 'flex flex-col gap-0.5',
  stop: 'relative flex items-center gap-2 rounded-[var(--radius-lg)] px-3 py-2 text-left text-sm font-semibold transition-[background-color,color,transform] duration-[var(--motion-duration-panel)] hover:bg-[var(--color-hover)]',
  stopActive: 'translate-x-1 bg-[var(--color-brand-100)] font-bold text-[var(--color-brand-800)]',
  stopDot: 'h-2 w-2 shrink-0 rounded-full bg-[var(--color-border-strong)] transition-colors',
  stopDotActive: 'bg-[var(--color-brand-600)]',
  stage: `relative min-w-0 lg:self-center ${COURSE_FLOAT}`,
  // List of parts and the words of the lit one, beside the view
  side: 'flex flex-col gap-4 lg:justify-center',
  // Keeps the room of the note so the list never moves when it shows
  noteSpace: 'hidden min-h-32 lg:block',
  note: `flex min-h-32 flex-col gap-2 ${COURSE_PANEL} p-4`,
  noteTitle: PROPERTY_LABEL,
  noteBody: 'text-base leading-relaxed',
  building:
    'grid grid-cols-1 h-[clamp(26rem,64dvh,44rem)] gap-3 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,0.7fr)]',
  buildingColumn: 'flex flex-col gap-3',
  buildingBlock:
    'skeleton-shimmer flex-1 rounded-[var(--radius-xl)] bg-[var(--color-surface-sunken)]',
} as const
