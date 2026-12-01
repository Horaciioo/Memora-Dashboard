/**
 * Skeleton shapes
 * @type {Record<string, string>}
 */

export const SKELETON_SHAPES = {
  line: 'h-4 w-full',
  row: 'h-11 w-full',
  tile: 'h-24 w-full',
  card: 'h-32 w-full',
  sheet: 'h-48 w-full',
  board: 'h-72 w-full',
} as const

export type SkeletonShape = keyof typeof SKELETON_SHAPES

/**
 * Animated brand loader
 * @type {Record<string, string>}
 */

export const BRAND_LOADER = {
  // Bare mark, no box
  tile: 'inline-flex shrink-0 items-center justify-center',
  tileMark: 'h-10',
  // Centred in a panel waiting on its data
  block: 'flex min-h-48 w-full flex-col items-center justify-center gap-3 py-10',
  blockTile: 'inline-flex items-center justify-center',
  blockMark: 'h-16',
  // Inside a pink button
  inline: 'brain-mark-white h-4 shrink-0',
  // On a light surface
  ink: 'h-6 shrink-0',
  caption: 'text-sm text-[var(--color-ink-subtle)]',
} as const

/**
 * Route skeleton layouts
 * @type {Record<string, string>}
 */

export const PAGE_SKELETON = {
  page: 'flex flex-col gap-8',
  // Banner stand-in and its title
  bannerFill: 'absolute inset-0',
  bannerTitle: 'h-8 w-56 max-w-full',
  stack: 'flex flex-col gap-3',
  // Raised box like the real sections
  box: 'flex flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface p-5 shadow-[var(--shadow-sm)]',
  grid: 'grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3',
  gridWide: 'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4',
  group: 'flex flex-col gap-4',
  groupHead: 'flex items-center gap-3',
  columns: 'grid grid-cols-1 gap-4 md:grid-cols-3',
  column: 'flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] p-3',
  split: 'grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]',
  file: 'grid grid-cols-1 gap-8 lg:grid-cols-[21rem_minmax(0,1fr)] lg:items-start',
  tabs: 'flex gap-2',
  hero: 'flex items-center gap-4',
} as const

/** @type {string} */

export const SKELETON_BASE = 'skeleton-shimmer rounded-[var(--radius-md)] bg-[var(--color-surface)]'
