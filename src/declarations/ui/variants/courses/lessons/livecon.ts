import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Livecon levels and the panel moving with them
 * @type {Record<string, string>}
 */

export const COURSE_LIVECON = {
  root: 'grid grid-cols-1 gap-5 lg:grid-cols-2',
  levels: 'flex flex-col gap-2',
  level:
    'flex items-start gap-3 rounded-[var(--radius-xl)] border-2 border-transparent bg-[var(--color-surface-raised)] p-4 text-left shadow-[var(--shadow-sm)] transition-[border-color,transform,box-shadow] duration-[var(--motion-duration-panel)]',
  levelActive: 'translate-x-1 shadow-[var(--shadow-md)]',
  levelBody: 'flex min-w-0 flex-col gap-1',
  levelName: 'text-base font-bold tracking-tight',
  levelText: 'text-sm leading-relaxed',
  levelNote: 'text-sm leading-relaxed text-[var(--color-ink-subtle)]',
  panel:
    'course-erase-in flex flex-col gap-3 rounded-[var(--radius-xl)] bg-[var(--color-surface-raised)] p-5 shadow-[var(--shadow-md)]',
  panelHead: 'flex items-center gap-2',
  panelIcon: 'h-5 w-5',
  panelTitle: PROPERTY_LABEL,
  sample:
    'flex flex-col gap-1.5 rounded-[var(--radius-lg)] border border-[var(--color-border)] p-3',
  sampleName: 'text-sm font-bold',
  measures: 'flex flex-wrap gap-1.5',
  measure: 'rounded-[var(--radius-sm)] px-2 py-0.5 text-xs font-bold',
  calm: 'border-[var(--color-apple-green)]',
  watch: 'border-[var(--color-apple-orange)]',
  crisis: 'border-[var(--color-apple-red)]',
  calmFill: 'bg-[color-mix(in_oklab,var(--color-apple-green)_18%,transparent)]',
  watchFill: 'bg-[color-mix(in_oklab,var(--color-apple-orange)_18%,transparent)]',
  crisisFill: 'bg-[color-mix(in_oklab,var(--color-apple-red)_18%,transparent)]',
  empty: 'text-sm text-[var(--color-ink-subtle)] italic',
} as const
