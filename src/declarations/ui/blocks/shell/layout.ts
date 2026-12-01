/**
 * Application shell classes
 * @type {Record<string, string>}
 */

export const APP_SHELL = {
  // Room right of the page for the rim
  frame: 'app-tone page-ground flex min-h-dvh md:pr-3',
  // Page with no rail, no rim, nothing around it
  frameBare: 'app-tone flex min-h-dvh bg-[var(--twitch-ground)]',
  // Window the page shows through
  window:
    'app-frame pointer-events-none fixed inset-y-3 right-3 left-[var(--shell-sidebar-w)] z-[35] transition-[left] duration-[var(--motion-duration-panel)] ease-[var(--motion-ease-out)] motion-reduce:transition-none hidden md:block print:hidden',
  // No rail
  windowBare: 'app-frame pointer-events-none fixed inset-3 z-[35] hidden md:block print:hidden',
  // Scrollbar inside the window
  windowTrack:
    'group/track pointer-events-auto absolute top-[var(--radius-window)] right-1 bottom-[var(--radius-window)] w-2.5 cursor-pointer',
  windowThumb:
    'absolute inset-x-0.5 top-0 cursor-grab rounded-full bg-[var(--color-ink)]/25 transition-[background-color,left,right] duration-[var(--motion-duration-fast)] group-hover/track:inset-x-0 group-hover/track:bg-[var(--color-ink)]/40 active:cursor-grabbing active:bg-[var(--color-ink)]/50',
  // Positioned so the page banner can span the whole column
  main: 'page-wash relative flex min-w-0 flex-1 flex-col bg-[var(--color-page)] md:ml-[var(--shell-sidebar-w)] md:transition-[margin-left] md:duration-[var(--motion-duration-panel)] ease-[var(--motion-ease-out)] motion-reduce:transition-none',
  // Gutters widen past md so a page never welds itself to either rail
  content:
    'shell-page mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pt-6 sm:px-6 sm:pt-8 md:px-8 md:pt-[calc(var(--banner-h)+2.5rem)] print:max-w-none print:p-0',
  // Trail on the photograph, the foot of the path stays whole
  breadcrumbs: 'hidden min-w-0 items-center gap-1 text-sm font-medium md:flex',
  crumb: 'flex min-w-0 items-center gap-1',
  crumbSeparator: 'size-3 shrink-0 opacity-60',
  crumbLink:
    'shrink-0 text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)]',
  crumbCategory: 'shrink-0 text-[var(--color-ink-subtle)]',
  crumbCurrent: 'truncate font-semibold',
} as const

/**
 * Mobile top bar classes
 * @type {Record<string, string>}
 */

export const TOP_BAR = {
  bar: 'mist sticky top-0 z-40 flex h-[calc(var(--shell-top-bar-h)+env(safe-area-inset-top))] items-center gap-2 border-b px-3 pt-[env(safe-area-inset-top)] md:hidden print:hidden',
  // Where the page trail lands
  crumbsHost: 'flex min-w-0 flex-1 items-center',
  crumbs: 'flex min-w-0 flex-1 items-center gap-1 text-sm font-medium',
  // Page options and star, at the right of the bar
  toolsHost: 'flex shrink-0 items-center',
  // Memora button
  assistant:
    'glass-panel flex size-9 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-[var(--color-hover)]',
  // Portrait of the file before its name
  crumbLead: 'flex size-6 shrink-0 items-center justify-center [&_svg]:size-6! [&>*]:size-6!',
  crumbFold:
    'flex size-7 shrink-0 items-center justify-center rounded-full text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-hover)]',
  // Pages behind the fold, in a box under the bar
  crumbList:
    'fixed inset-x-3 top-[calc(var(--shell-top-bar-h)+env(safe-area-inset-top)+0.25rem)] z-40 flex flex-col divide-y divide-[var(--color-border)] rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] shadow-[var(--shadow-lg)]',
  crumbRow:
    'flex min-h-11 items-center gap-2 px-4 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-hover)]',
  crumbRowStatic: 'flex min-h-11 items-center gap-2 px-4 text-sm text-[var(--color-ink-subtle)]',
  crumbScrim: 'fixed inset-0 z-30',
} as const

/**
 * Loading bar classes
 * @type {Record<string, string>}
 */

export const LOADING_BAR = {
  track: 'pointer-events-none fixed inset-x-0 top-0 z-[90] h-0.5 overflow-hidden',
  runner:
    'loading-bar-run absolute inset-y-0 w-2/5 rounded-full bg-linear-to-r from-transparent via-[var(--color-brand-500)] to-transparent',
} as const

/**
 * System screen classes
 * @type {Record<string, string>}
 */

export const SYSTEM_SCREEN = {
  // Alone on the page
  stage: 'flex min-h-dvh items-center justify-center px-4 py-16 sm:px-6',
  // Inside the shell
  inset: 'flex min-h-[60dvh] items-center justify-center py-12',
  column: 'flex w-full max-w-lg flex-col items-center gap-4 text-center',
  word: 'font-[family-name:var(--font-display)] text-8xl leading-none font-bold tracking-tight text-[var(--color-ink-accent)] sm:text-9xl',
  title: 'text-2xl font-bold tracking-wide uppercase sm:text-3xl',
  description: 'max-w-sm text-sm leading-relaxed text-[var(--color-ink-subtle)] sm:text-base',
  reference: 'font-[family-name:var(--font-mono)] text-xs text-[var(--color-ink-subtle)]',
  action: 'pt-2',
  // Word inked like a rubber stamp
  stampWord:
    'stamp-strike -rotate-12 rounded-[var(--radius-lg)] border-[6px] border-double border-current px-5 py-1 font-[family-name:var(--font-display)] text-7xl leading-none font-bold tracking-tight text-[var(--color-danger)] uppercase opacity-90 sm:text-8xl',
} as const

/**
 * Update button above the account box, same width, sunset glass
 * @type {Record<string, string>}
 */

export const UPDATE_BUTTON = {
  wrapper: 'flex min-w-0 flex-col gap-1.5',
  button:
    'glass-sunset rail-fold w-full rounded-[var(--radius-xl)] border px-3 py-2 text-center text-sm font-semibold text-[var(--color-on-sunset)] transition-transform hover:brightness-105 active:scale-[0.98] motion-reduce:transition-none',
  note: 'glass-panel flex flex-col gap-2 rounded-[var(--radius-lg)] border px-3 py-2 text-xs text-[var(--color-ink-muted)]',
  actions: 'flex items-center justify-end gap-3',
  link: 'font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-ink-subtle)]',
} as const

/**
 * Splash screen classes
 * @type {Record<string, string>}
 */

export const SPLASH = {
  overlay: 'splash cursor-pointer select-none',
  ground: 'splash-ground pointer-events-none absolute inset-0 overflow-hidden',
  stage: 'splash-stage absolute inset-0 grid place-items-center',
  halo: 'splash-halo pointer-events-none',
  brain: 'splash-brain relative',
  piece: 'splash-piece absolute',
} as const
