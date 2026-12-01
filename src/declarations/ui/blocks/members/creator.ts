/**
 * Creator file, identity box beside the teams
 * @type {Record<string, string>}
 */

export const CREATOR_FILE = {
  root: 'flex flex-col gap-6',
  designStack: 'flex flex-col divide-y divide-[var(--color-border)]',
  designTitle: 'text-xs font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  designTop: 'flex flex-wrap items-start divide-x divide-[var(--color-border)] pb-6',
  designCell: 'flex flex-col gap-3 px-6 first:pl-0 last:pr-0',
  designGallery: 'flex flex-col gap-3 pt-6',
  bannerGrid: 'grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5',
  designCard:
    'group relative flex cursor-pointer items-center justify-center overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-sunken)] shadow-[var(--shadow-sm)] transition-[transform,box-shadow] duration-[var(--motion-duration-base)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] disabled:cursor-default disabled:hover:translate-y-0',
  designBanner: 'aspect-[3/1] w-full',
  designBannerTall: 'aspect-[3/4] w-full',
  designCaption:
    'absolute inset-x-0 bottom-0 bg-[var(--color-media-shade)] px-3 py-2 text-xs font-semibold text-[var(--color-on-media)]',
  designAvatar: 'size-24',
  designLogo: 'aspect-[2/1] h-24',
  designImage: 'h-full w-full object-cover',
  designLogoImage: 'h-full w-full object-contain p-3',
  designAvatarImage: 'h-full w-full object-cover',
  designEmpty:
    'flex-col gap-2 border-dashed text-sm text-[var(--color-ink-subtle)] shadow-none hover:translate-y-0 hover:bg-[var(--color-hover)]',
  grid: 'grid items-start gap-3 sm:grid-cols-2 xl:grid-cols-3',
  column: 'flex flex-col gap-3',
  railHead:
    'relative isolate flex items-center gap-4 overflow-hidden bg-[var(--color-media-shade)] p-4 text-[var(--color-on-media)] md:p-5',
  railBody: 'flex flex-col gap-6 p-4 md:p-5',
  railPortrait: 'shrink-0 shadow-[var(--shadow-lg)] ring-4 ring-[var(--color-on-media)]',
  railName: 'min-w-0 text-xl font-bold tracking-tight break-words',
  box: 'flex min-w-0 flex-col rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface shadow-[var(--shadow-sm)]',
  boxHead:
    'flex w-full min-w-0 cursor-pointer items-center gap-3 rounded-[var(--radius-xl)] p-3 text-left transition-colors hover:bg-[var(--color-hover)]',
  boxName: 'min-w-0 flex-1 truncate text-sm font-semibold text-[var(--color-ink)]',
  boxMeta: 'truncate text-xs text-[var(--color-ink-subtle)]',
  boxMetaEmpty: 'truncate text-xs text-[var(--color-ink-subtle)] italic',
  chevron: 'size-4 shrink-0 text-[var(--color-ink-subtle)] transition-transform',
  chevronOpen: 'rotate-180',
  fold: 'grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-[var(--motion-duration-slow)] ease-[var(--motion-ease-out)] motion-reduce:transition-none',
  foldOpen:
    'grid grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-[var(--motion-duration-slow)] ease-[var(--motion-ease-out)] motion-reduce:transition-none',
  foldClip: 'min-h-0 overflow-hidden',
  foldBody: 'flex flex-col gap-2 px-3 pb-3',
  stack: 'flex flex-col gap-4',
  empty: 'text-sm text-[var(--color-ink-subtle)] italic',
}

/**
 * Creator group of the moderator list: a wide banner, then the box of its moderators
 * @type {Record<string, string>}
 */

export const CREATOR_GROUP = {
  root: 'flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] shadow-[var(--shadow-md)]',
  banner:
    'relative isolate flex min-h-20 w-full cursor-pointer items-center gap-4 overflow-hidden bg-[var(--color-media-shade)] px-4 py-3 text-left text-[var(--color-on-media)] sm:px-6',
  // Banner shown sharp, only the name side is shaded
  backdrop: 'absolute inset-0 -z-20 h-full w-full object-cover',
  wash: 'absolute inset-0 -z-10 bg-gradient-to-r from-[color-mix(in_srgb,var(--color-media-shade)_65%,transparent)] via-transparent to-transparent',
  portrait: 'shrink-0 shadow-[var(--shadow-lg)] ring-2 ring-[var(--color-on-media)]',
  name: 'min-w-0 flex-1 truncate text-xl font-bold tracking-tight sm:text-2xl',
  chevron:
    'size-5 shrink-0 transition-transform duration-[var(--motion-duration-slow)] ease-[var(--motion-ease-out)]',
  chevronOpen: 'rotate-180',
  // Rows slide, the content fades and settles a beat later
  fold: 'grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
  foldOpen:
    'grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
  foldClip: 'min-h-0 overflow-hidden',
  box: 'card-surface p-4 opacity-0 -translate-y-3 transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none sm:p-5',
  boxOpen:
    'card-surface p-4 opacity-100 translate-y-0 transition-[opacity,translate] delay-100 duration-400 ease-out motion-reduce:transition-none sm:p-5',
  // Sections inside a box
  sections: 'flex flex-col gap-5',
  section: 'flex flex-col gap-3',
  sectionHeading: 'text-xs font-bold tracking-wider text-[var(--color-ink-subtle)] uppercase',
} as const
