/**
 * Numbered steps beside a talk
 * @type {Record<string, string>}
 */

export const TIMELINE_STYLES = {
  // Across on phone & down beside
  list: 'flex w-full shrink-0 items-start lg:flex-col',
  // Dashed link under the number
  item: "relative flex min-w-0 flex-1 justify-center after:absolute after:top-4 after:right-[calc(-50%+1.5rem)] after:left-[calc(50%+1.5rem)] after:border-t-2 after:border-dashed after:border-[var(--color-border-strong)] after:content-[''] last:after:hidden lg:w-full lg:flex-none lg:justify-start lg:pb-8 lg:after:top-9 lg:after:right-auto lg:after:bottom-1 lg:after:left-[calc(1rem-1px)] lg:after:border-t-0 lg:after:border-l-2 lg:last:pb-0",
  step: 'flex min-w-0 flex-col items-center gap-2 text-center lg:flex-row lg:gap-3 lg:text-left',
  button:
    'cursor-pointer rounded-[var(--radius-lg)] disabled:cursor-default focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  number:
    'grid size-8 shrink-0 place-items-center rounded-full border-2 border-[var(--color-border-strong)] text-sm font-bold tabular-nums text-[var(--color-ink-subtle)]',
  numberCurrent:
    '!border-[var(--color-brand-600)] bg-[var(--color-brand-600)] !text-[var(--color-on-brand)]',
  numberDone:
    '!border-[var(--color-success)] bg-[var(--color-success)] !text-[var(--color-on-solid)]',
  label:
    'text-xs leading-tight font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase lg:text-sm',
  labelCurrent: '!text-[var(--color-ink)]',
} as const
