/**
 * Sunset box under the rail shortcuts
 * @type {Record<string, string>}
 */

export const PLAY_NOTICE = {
  wrap: 'shrink-0 px-4 pt-2',
  bubble:
    'play-notice relative flex items-center justify-center gap-3 overflow-hidden rounded-md border-2 px-3.5 py-3 text-white',
  bubbleCompact: 'h-11 justify-center px-0 py-0',
  icon: 'h-6 w-6 shrink-0',
  text: 'min-w-0',
  logo: 'flex w-full items-center justify-center gap-3',
  brandMark: 'h-8 w-auto shrink-0',
  title: 'flex min-w-0 items-center',
  brandName: 'h-4 w-auto max-w-full',
} as const

/**
 * Faces of the players sitting at a game
 * @type {Record<string, string>}
 */

export const PLAY_FEATURE = {
  faces: 'flex items-center -space-x-2',
  face: 'ring-2 ring-[var(--play-night)]',
} as const
