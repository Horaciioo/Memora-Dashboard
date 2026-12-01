import { SOLID } from '@/declarations/ui/variants/games/play/shared'

/**
 * Invitation picker, everyone or chosen people
 * @type {Record<string, string>}
 */

export const PLAY_INVITE = {
  anchor: 'relative',
  panel: `${SOLID} absolute top-full left-0 z-30 mt-3 flex w-96 flex-col gap-2 p-3 text-[var(--play-ink)] max-md:fixed max-md:inset-auto max-md:top-1/2 max-md:left-1/2 max-md:z-80 max-md:mt-0 max-md:w-[calc(100vw-2rem)] max-md:max-w-md max-md:-translate-x-1/2 max-md:-translate-y-1/2 max-md:max-h-[85dvh] max-md:overflow-y-auto`,
  // Phone: a centred modal, so side anchors do nothing
  panelEnd: 'right-0 left-auto',
  panelCentered: 'left-1/2 right-auto -translate-x-1/2',
  // Dim page behind the phone modal
  scrim: 'fixed inset-0 z-79 bg-[var(--color-scrim)]/40 md:hidden',
  // Over the composer, as wide as it so the chat never clips it
  panelDock: `${SOLID} absolute inset-x-3 bottom-full z-30 mb-2 flex flex-col gap-3 p-3 text-[var(--play-ink)]`,
  // Opens in the seats grid, never clipped
  anchorInline: 'contents',
  // Full screen sheet on a phone
  panelInline: `${SOLID} relative col-span-full mx-auto mt-2 flex w-full max-w-md flex-col gap-2 p-3 text-[var(--play-ink)] max-md:fixed max-md:inset-auto max-md:top-1/2 max-md:left-1/2 max-md:z-80 max-md:mt-0 max-md:w-[calc(100vw-2rem)] max-md:max-w-md max-md:-translate-x-1/2 max-md:-translate-y-1/2 max-md:max-h-[85dvh] max-md:overflow-y-auto`,
  // Tip aimed at the trigger above
  arrow:
    'absolute -top-1.5 left-[var(--arrow-x,50%)] size-3 max-md:hidden -translate-x-1/2 rotate-45 bg-[var(--play-panel-strong)] ring-1 ring-[var(--play-line)] [clip-path:polygon(0_0,100%_0,0_100%)]',
  choiceIcon: 'size-5 shrink-0',
  level:
    'rounded-lg bg-[var(--play-chip)] px-2.5 py-1 text-xs font-extrabold text-[var(--play-ink)] hover:bg-[var(--play-line)] disabled:opacity-50',
  foot: 'flex flex-col gap-2 border-t border-[var(--play-line)] pt-3',
  // Everyone and spectator, side by side
  options: 'grid grid-cols-2 gap-2',
  option:
    'flex min-w-0 items-center justify-center gap-2 rounded-xl bg-[var(--play-chip)] px-3 py-2 text-xs font-extrabold text-[var(--play-ink-soft)] hover:text-[var(--play-ink)] disabled:opacity-50 aria-pressed:bg-[var(--play-key)] aria-pressed:text-[var(--play-key-ink)] md:text-sm',
  // Bots on one line, label then levels
  botsRow: 'flex flex-wrap items-center gap-2 px-1',
  botsLabel:
    'mr-auto text-micro font-extrabold tracking-widest text-[var(--play-ink-faint)] uppercase',
  search:
    'min-w-0 flex-1 rounded-xl bg-[var(--play-chip)] px-3 py-2 text-sm font-semibold md:py-2.5 placeholder:text-[var(--play-ink-faint)] focus:outline-none',
  head: 'flex items-center gap-2',
  close:
    'grid size-8 place-items-center rounded-lg text-[var(--play-ink-soft)] hover:bg-[var(--play-chip)] hover:text-[var(--play-ink)]',
  // Only a phone sheet needs a way out, elsewhere a tap outside closes
  closeMobile: 'md:hidden',
  closeIcon: 'size-4',
  section: 'flex flex-col',
  sectionTitle:
    'px-2 pt-2 pb-1 text-micro font-extrabold tracking-widest text-[var(--play-ink-faint)] uppercase',
  people: 'flex flex-col max-md:flex-1',
  // Search results can run long, only they scroll
  peopleSearch: 'max-h-48 overflow-y-auto max-md:max-h-none',
  // Faces side by side, name under each
  faces: 'grid grid-cols-5 gap-x-1.5 gap-y-1 px-1 pb-1',
  face: 'flex min-w-0 flex-col items-center gap-1 rounded-xl p-1.5 transition-colors hover:bg-[var(--play-chip)]',
  faceSent: 'cursor-default opacity-70 hover:bg-transparent',
  faceAvatar: 'relative',
  faceBadge:
    'absolute -right-0.5 -bottom-0.5 grid size-4 place-items-center rounded-full bg-[var(--play-ink)] text-[var(--play-panel-strong)] ring-2 ring-[var(--play-panel-strong)]',
  faceName: 'w-full truncate text-center text-micro font-bold md:text-xs',
  stateIcon: 'size-2.5',
  empty: 'px-2 py-2 text-sm italic text-[var(--play-ink-faint)]',
  // Join with a code from the hub
  entry: 'flex w-full flex-col gap-2',
  entryInput:
    'w-full rounded-xl bg-[var(--play-chip)] px-3 py-3 text-center text-base font-extrabold tracking-[0.3em] text-[var(--play-ink)] uppercase placeholder:text-[var(--play-ink-faint)] placeholder:tracking-normal placeholder:normal-case focus:outline-none',
} as const
