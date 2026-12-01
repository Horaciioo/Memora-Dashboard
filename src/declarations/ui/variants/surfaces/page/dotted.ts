/**
 * Items of one line split by a drawn dot
 * @type {Record<string, string>}
 */

export const DOTTED = {
  root: 'inline-flex flex-wrap items-center gap-x-2 gap-y-0.5',
  dot: 'size-1 shrink-0 rounded-full bg-current opacity-40',
  // Between two inline pieces of text
  mark: 'mx-2 inline-block size-1 rounded-full bg-current align-middle opacity-40',
} as const
