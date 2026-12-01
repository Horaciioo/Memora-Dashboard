// Side column in px: starts as w-72, stretched or narrowed by hand between min and max
export const MODVIEW_SIDE_WIDTH = { start: 288, min: 208, max: 640 } as const

/**
 * Preview page around the Mod View
 * @type {Record<string, string>}
 */

export const MODVIEW_PREVIEW = {
  root: 'flex min-h-0 w-full flex-1 flex-col gap-2',
  toolbar: 'flex flex-wrap items-center justify-center gap-3',
} as const

/**
 * Workspace holding the windows: columns, handles, drop marks
 * @type {Record<string, string>}
 */

export const MODVIEW_WORKSPACE = {
  root: 'flex min-h-0 min-w-0 flex-1',
  column: 'flex min-h-0 min-w-0 flex-col',
  away: 'hidden',
  // Handle between the stage and the right column, lent from the gap already there
  sideHandle: 'relative z-10 hidden w-0 -mx-[calc(var(--modview-gap)/2)] lg:block',
  sideHandleGrip: 'absolute inset-y-0 left-1/2 flex -translate-x-1/2',
  row: 'flex min-h-0 min-w-0 gap-[var(--modview-gap)]',
  slot: 'relative flex min-h-0 min-w-0 flex-col',
  // Handles between two columns or two windows
  columnHandle:
    'group relative z-10 w-[var(--modview-gap)] shrink-0 cursor-col-resize touch-none outline-none focus-visible:bg-[var(--color-focus-halo)]',
  rowHandle:
    'group relative z-10 h-[var(--modview-gap)] shrink-0 cursor-row-resize touch-none outline-none focus-visible:bg-[var(--color-focus-halo)]',
  columnGrip:
    'absolute inset-y-6 left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-transparent transition-colors group-hover:bg-[var(--color-brand-400)] group-active:bg-[var(--color-brand-600)]',
  rowGrip:
    'absolute inset-x-6 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-transparent transition-colors group-hover:bg-[var(--color-brand-400)] group-active:bg-[var(--color-brand-600)]',
  // Where a dragged window would land
  dropLeft:
    'pointer-events-none absolute inset-y-0 left-0 z-40 w-1.5 rounded-full bg-[var(--color-brand-600)]',
  dropRight:
    'pointer-events-none absolute inset-y-0 right-0 z-40 w-1.5 rounded-full bg-[var(--color-brand-600)]',
  dropTop:
    'pointer-events-none absolute inset-x-0 top-0 z-40 h-1.5 rounded-full bg-[var(--color-brand-600)]',
  dropBottom:
    'pointer-events-none absolute inset-x-0 bottom-0 z-40 h-1.5 rounded-full bg-[var(--color-brand-600)]',
  dragging: 'opacity-50',
} as const

/**
 * Icon column on the left of a Mod View, bare on the page
 * @type {Record<string, string>}
 */

export const MODVIEW_SIDEBAR = {
  root: 'relative z-30 flex w-11 shrink-0 flex-col items-center justify-between py-1',
  end: 'flex size-10 cursor-pointer items-center justify-center rounded-[var(--radius-lg)] transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
  divider: 'h-px w-6 bg-[var(--color-border)]',
  creator: 'flex size-10 items-center justify-center',
  creatorPicker: 'relative flex size-10 flex-col items-center',
  creatorButton:
    'flex size-10 items-center justify-center rounded-full transition-[transform,box-shadow] hover:scale-105 hover:shadow-[var(--shadow-sm)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  creatorChoices:
    'creator-stack-enter absolute top-full z-20 mt-2 flex flex-col gap-2 rounded-full border border-[var(--color-border)] card-surface p-1.5 shadow-[var(--shadow-md)]',
  creatorChoice:
    'flex size-10 items-center justify-center rounded-full transition-[transform,filter] hover:scale-105 focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  creatorChoiceInactive: 'grayscale opacity-40 hover:opacity-70',
  // Leave dialog: two full width choices split by a line
  leaveChoices: 'grid w-full grid-cols-1 gap-3 sm:grid-cols-3',
  leaveButton: 'w-full min-w-0',
  stack: 'flex flex-col items-center gap-3',
  group: 'relative flex flex-col items-center gap-1',
  button:
    'flex size-10 cursor-pointer items-center justify-center rounded-[var(--radius-lg)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
  buttonOpen: 'bg-[var(--color-hover)]',
  icon: 'size-5',
  panel:
    'popover-enter glass-panel absolute left-full z-[60] ml-4 flex max-h-[70dvh] flex-col gap-1 overflow-y-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] p-2 text-sm shadow-[var(--shadow-lg)]',
  // Centred on its glyph, the arrow points at it
  // Room for a list with its own controls
  panelNormal: 'w-72',
  panelWide: 'w-[26rem] !max-h-[55dvh]',
  panelTop: 'top-1/2 -translate-y-1/2',
  panelBottom: 'top-1/2 -translate-y-1/2',
  arrow:
    'glass-panel pointer-events-none absolute top-1/2 left-full z-[60] ml-2 h-3.5 w-2 -translate-y-1/2 border-0 [clip-path:polygon(100%_0,0_50%,100%_100%)]',
  subtitle: 'px-2.5 pb-1 text-xs text-[var(--color-ink-subtle)]',
  titleRow: 'flex items-center justify-between gap-2 px-1.5 pt-1 pb-2',
  // Glyph on a soft tile, then the name in bold
  titleHead: 'flex min-w-0 items-center gap-2.5',
  titleTile:
    'flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-selection)] text-[var(--color-on-selection)]',
  titleIcon: 'size-[1.125rem]',
  title: 'min-w-0 truncate text-base font-bold tracking-tight text-[var(--color-ink)]',
} as const

/**
 * Page holding a Mod View
 * @type {Record<string, string>}
 */

export const MODVIEW_PAGE = {
  // Named for screen readers
  title: 'sr-only',
  // Fills the screen under the shell padding
  wrapper: 'flex min-h-0 w-full flex-1 flex-col gap-2',
  // Live that cannot be entered yet or any more
  closed: 'mx-auto my-auto flex max-w-md flex-col items-center gap-3 text-center',
  closedTitle: 'text-xl font-bold tracking-tight',
  closedBody: 'text-sm text-[var(--color-ink-subtle)]',
} as const
