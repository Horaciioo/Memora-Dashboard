import type { OrgRole } from '@/declarations/academy/curriculum/types'
import { COURSE_PANEL } from '@/declarations/ui/variants/courses/course/player'

/**
 * Chart of who decides the Livecon, with the words said at each step
 * @type {Record<string, string>}
 */

export const COURSE_ORG = {
  root: 'mx-auto flex w-full max-w-5xl flex-col items-center gap-5',
  canvas: 'relative aspect-[8/5] w-full',
  // Panel of its own, when the chart is not inside the box of a subject
  canvasBox: `overflow-hidden ${COURSE_PANEL}`,
  lines: 'pointer-events-none absolute inset-0 size-full text-[var(--color-ink-subtle)]',
  // Colour of a part, taken by its bubble too, a touch deeper toward the bottom right
  fill: 'bg-[linear-gradient(135deg,color-mix(in_srgb,var(--org-color)_85%,var(--color-media-shade)),color-mix(in_srgb,var(--org-color)_62%,var(--color-media-shade)))] text-[var(--color-on-media)]',
  node: 'absolute flex items-center justify-center rounded-[var(--radius-lg)] px-2 text-center text-sm leading-tight font-bold shadow-[var(--shadow-sm)] transition-shadow duration-[var(--motion-duration-slow)]',
  nodeLit: 'shadow-[0_0_0_3px_var(--color-surface),0_0_0_5px_var(--org-color),var(--shadow-md)]',
  bubble:
    'absolute w-[30%] -translate-y-1/2 rounded-[var(--radius-lg)] p-3 text-sm leading-snug font-semibold shadow-[var(--shadow-md)] transition-[opacity,translate] duration-[var(--motion-duration-slow)] after:absolute after:top-1/2 after:-right-1.5 after:size-3 after:-translate-y-1/2 after:rotate-45 after:rounded-[2px] after:bg-[color-mix(in_srgb,var(--org-color)_62%,var(--color-media-shade))] after:content-[""]',
  bubbleHidden: 'pointer-events-none translate-x-3 opacity-0',
  controls: 'flex justify-center',
} as const

/**
 * Colour of a part of the chart by its level of authority
 * @type {Record<string, string>}
 */

export const COURSE_ORG_ROLES: Record<OrgRole, string> = {
  owner: '[--org-color:var(--color-apple-red)]',
  admin: '[--org-color:var(--color-apple-orange)]',
  lead: '[--org-color:var(--color-apple-green)]',
  moderation: '[--org-color:var(--color-neutral)]',
  outside: '[--org-color:var(--color-mauve-600)]',
}
