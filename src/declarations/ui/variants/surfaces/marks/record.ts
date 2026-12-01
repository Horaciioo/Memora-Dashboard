/**
 * Creator & project labels
 * @type {Record<string, string>}
 */

export const RECORD_LABEL = {
  row: 'inline-flex min-w-0 items-center gap-2 align-middle',
  group: 'inline-flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 align-middle',
  // Long title on two phone lines
  name: 'line-clamp-2 break-words md:block md:truncate',
  emoji: 'shrink-0 text-base leading-none',
} as const
