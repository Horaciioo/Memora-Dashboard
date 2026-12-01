/**
 * Auth shell classes: a gradient figure beside the form
 * @type {Record<string, string>}
 */

export const AUTH_SHELL = {
  page: 'grid grid-cols-1 min-h-dvh lg:grid-cols-2',
  // Gradient band above the form on mobile, the half page from lg
  art: 'relative flex h-36 items-center justify-center overflow-hidden bg-[image:var(--gradient-frame)] lg:h-auto',
  figure: 'hidden w-3/5 max-w-md lg:block',
  main: 'flex flex-col items-center justify-center px-6 py-12',
  column: 'flex w-full max-w-sm flex-col gap-6',
  logo: 'flex items-center justify-center',
  wordmark: 'h-auto w-40',
  card: 'card-surface rounded-[var(--radius-xl)] border border-[var(--color-border)] p-6 shadow-[var(--shadow-md)] sm:p-8',
  title: 'mb-6 text-2xl font-bold tracking-tight',
} as const

/**
 * Sign-in showcase classes
 * @type {Record<string, string>}
 */

export const LOGIN_SHELL = {
  page: 'relative isolate flex min-h-dvh flex-col overflow-hidden bg-[var(--color-background)] text-[var(--color-on-media)]',
  photo: 'showcase-photo -z-20 object-cover object-[50%_35%]',
  scrim: 'showcase-scrim absolute inset-0 -z-10',
  header: 'flex items-center justify-between gap-4 px-6 py-6 sm:px-10 lg:px-16',
  wordmark: 'h-auto w-32 brightness-0 invert sm:w-36',
  link: 'link-media truncate text-caption font-medium',
  main: 'flex flex-1 items-center justify-center px-4 pb-8 pt-24 sm:px-10 lg:pt-32',
  card: 'card-surface flex w-full flex-col gap-5 rounded-[var(--radius-xl)] border border-[var(--color-border)] p-6 text-[var(--color-ink)] shadow-[var(--shadow-md)] sm:max-w-md sm:p-8',
  cardTitle: 'text-page font-bold tracking-tight',
} as const
