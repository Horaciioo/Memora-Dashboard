/**
 * Avatar styles
 * @type {Record<string, string>}
 */

export const AVATAR_STYLES = {
  base: 'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--color-brand-600)] font-semibold text-[var(--color-on-brand)] select-none',
  xs: 'h-6 w-6 text-micro',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-16 w-16 text-lg',
  xl: 'h-24 w-24 text-2xl',
  hero: 'h-36 w-36 text-5xl sm:h-44 sm:w-44',
  stack: 'flex items-center -space-x-2',
  stackWrapped: 'flex flex-wrap items-center gap-y-0.5 pr-2 [&>*]:-mr-2',
  ring: 'ring-2 ring-[var(--color-surface-raised)]',
} as const

export type AvatarSize = Extract<
  keyof typeof AVATAR_STYLES,
  'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'hero'
>
