/**
 * Memora Intelligence page
 * @type {Record<string, string>}
 */

export const INTELLIGENCE_STYLES = {
  // Phone greeting on top
  page: 'mx-auto flex w-full max-w-3xl md:max-w-4xl has-[[data-talking]]:max-w-[88rem] flex-col gap-10 pt-4 pb-6 has-[[data-talking]]:md:gap-0 has-[[data-talking]]:md:pt-4 has-[[data-talking]]:md:pb-0 has-[[data-talking]]:md:-mb-8 md:gap-12 md:pt-12 md:pb-16',
  // Conversation written on the page itself
  thread:
    'min-h-0 w-full flex-1 overflow-y-auto overscroll-contain pt-[var(--bleed,0px)] lg:col-start-2 lg:row-start-1',
  // Talking page keeps window height
  heroChat:
    'h-[calc(100dvh-14rem)] items-stretch gap-4 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)_14rem] lg:grid-rows-[minmax(0,1fr)_auto] lg:gap-x-8',
  // Reading column
  column: 'mx-auto flex w-full max-w-3xl flex-col',
  // Greeting & composer mid window
  heroIdle: 'max-md:pb-40 md:-mt-[var(--banner-h,0px)] md:pt-4',
  // Beside the chat
  agenda:
    'hidden flex-col gap-2 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:flex lg:mt-[var(--bleed,0px)] lg:self-start',
  agendaTitle: 'px-3 text-sm font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  hero: 'flex w-full flex-col items-center gap-6 max-md:gap-4',
  // Install card under tickets
  install: 'w-full max-w-md',
  title:
    'flex items-center gap-3 text-center text-3xl font-semibold tracking-tight max-md:self-start max-md:text-left md:gap-4 md:text-5xl',
  titleMark: 'size-9 shrink-0 md:size-14',
  // Pinned bottom of phone screen
  dockWrap:
    'max-md:fixed max-md:inset-x-0 max-md:bottom-[calc(var(--shell-dock-clearance,0px)+0.5rem)] max-md:z-30 max-md:flex max-md:flex-col max-md:gap-2 max-md:bg-[var(--color-page)] max-md:px-3 max-md:py-2 md:flex md:w-full md:flex-col md:gap-2 lg:col-start-2 lg:row-start-2',
  // Small notice under composer
  notice:
    'mx-auto w-full max-w-3xl px-1 text-center text-xs leading-snug text-[var(--color-ink-subtle)]',
  composer:
    'mx-auto flex w-full max-w-3xl items-end gap-2 md:flex-col md:items-stretch md:p-3 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] py-2 pr-2 pl-4 shadow-[var(--shadow-sm)] transition-shadow focus-within:shadow-[var(--shadow-md)]',
  send: 'flex shrink-0 md:self-end',
  // No border
  input:
    'md:min-h-14 md:flex-none md:self-stretch md:px-1 composer-field field-sizing-content max-h-40 min-h-9 flex-1 resize-none self-center appearance-none border-0 bg-transparent p-0 py-1.5 text-base leading-snug shadow-none ring-0 outline-none placeholder:text-[var(--color-ink-subtle)] focus:border-0 focus:shadow-none focus:ring-0 focus:outline-none focus-visible:outline-none',
  // Room under pinned phone composer
  recap: 'flex flex-col gap-4 max-md:pb-40',
  recapHead: 'flex flex-col gap-1',
  recapTitle: 'text-section font-semibold tracking-tight',
  recapLead: 'text-sm leading-snug text-[var(--color-ink-subtle)]',
  steps: 'flex flex-col gap-2 text-sm leading-snug',
  step: 'flex items-start gap-3 rounded-[var(--radius-lg)] bg-[var(--color-surface-raised)] px-4 py-3',
  stepNumber:
    'grid size-6 shrink-0 place-items-center rounded-full bg-[var(--color-brand-600)] text-xs font-bold text-[var(--color-on-brand)]',
  recapActions: 'flex flex-wrap items-center gap-2',
} as const
