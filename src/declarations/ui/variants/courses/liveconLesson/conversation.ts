/**
 * Handover told as a conversation
 * @type {Record<string, string>}
 */

export const COURSE_CONVERSATION = {
  layout: 'grid grid-cols-1 gap-8 lg:grid-cols-[minmax(22rem,28rem)_minmax(0,1fr)]',
  side: 'flex min-w-0 flex-col gap-5',
  // Column as tall as the Mod View, older bubbles melt away at the top
  column: 'relative h-[28rem] min-h-0 lg:h-auto lg:flex-1',
  scroll: 'absolute inset-0 overflow-y-auto overscroll-contain px-1 py-2 [scrollbar-width:none]',
  // Older bubbles melt away once scrolled off the top
  columnFaded: '[mask-image:linear-gradient(to_bottom,transparent,black_30%)]',
  list: 'flex flex-col gap-6',
  line: 'flex max-w-[92%] flex-col items-start',
  // Box of who speaks to whom, laid over the bubble, names tinted
  label:
    'relative z-10 -mb-3.5 ml-4 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3.5 py-1 text-sm font-bold tracking-tight text-[var(--color-ink)] shadow-[var(--shadow-float)]',
  // Plain bubble, its tail cut as a triangle
  bubble:
    'relative rounded-[1.5rem] bg-[var(--color-surface-raised)] px-5 pt-7 pb-4 text-base leading-relaxed shadow-[var(--shadow-md)] before:absolute before:bottom-0 before:-left-2 before:h-4 before:w-4 before:bg-inherit before:[clip-path:polygon(100%_0,100%_100%,0_100%)] before:content-[""]',
  stage: 'min-w-0',
} as const
