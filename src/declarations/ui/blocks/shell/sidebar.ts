import { EMPTY_VALUE, PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Boxes opened from the rail
 * @type {Record<string, string>}
 */

export const RAIL_POPOVER = {
  // Dims the page so the box stands out
  scrim: 'overlay-enter fixed inset-0 z-[65] bg-[var(--color-scrim)]/40',
  panel:
    'rail-reset surface-enter fixed bottom-6 left-[calc(var(--shell-sidebar-w)+1.5rem)] z-[70] flex max-h-[calc(100dvh-3rem)] flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] glass-panel shadow-[var(--shadow-lg)]',
  // Lifted off the page by a layered shadow alone, no outline
  bell: 'w-[26rem] max-w-[calc(100vw-var(--shell-sidebar-w)-3rem)] border-transparent! shadow-[var(--shadow-lifted)]!',
  // Wide, not tall
  account: 'w-[26rem] max-w-[calc(100vw-var(--shell-sidebar-w)-3rem)]',
  // Glyph above the title
  head: 'relative flex shrink-0 flex-col items-center gap-1.5 border-b border-[var(--color-border)] px-4 pt-5 pb-4 text-center',
  headGlyph: 'h-8 w-8 shrink-0',
  headTitle: 'text-xl leading-none font-bold tracking-tight',
  headMeta: 'text-xs font-semibold text-[var(--color-ink-subtle)]',
  headAction: 'absolute top-2 right-2',
  body: 'min-h-0 flex-1 overflow-y-auto p-2',
} as const

/**
 * Left sidebar classes
 * @type {Record<string, string>}
 */

export const LEFT_SIDEBAR = {
  // Rail standing on the frame
  rail: 'rail-ground relative z-40 font-[family-name:var(--font-system)] hidden w-[var(--shell-sidebar-w)] shrink-0 flex-col py-3 md:fixed md:inset-y-0 md:left-0 md:flex md:transition-[width] md:duration-[var(--motion-duration-panel)] ease-[var(--motion-ease-out)] motion-reduce:transition-none print:hidden',
  // Calendar menu or classic menu, plain buttons
  viewButtons: 'flex shrink-0 gap-2 px-4 pb-3',
  viewButton:
    'flex h-8 flex-1 items-center justify-center rounded-[var(--radius-lg)] border border-transparent text-caption font-semibold text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)]',
  viewButtonActive:
    'glass-panel !border-solid text-[var(--color-ink)] shadow-[var(--shadow-md)] hover:bg-transparent',
  // Panes gliding sideways
  slides: 'relative flex min-h-0 flex-1 overflow-hidden',
  slidesStrip:
    'flex h-full shrink-0 transition-transform duration-[var(--motion-duration-panel)] ease-[var(--motion-ease-out)]',
  slidesPane: 'flex h-full min-w-0 flex-1 flex-col',
  // Page panel in the rail
  slot: 'flex min-h-0 flex-1 flex-col px-3',
  // Creator switch
  creatorRow: 'flex shrink-0 justify-center px-4 pb-3',
  // Search bar
  // Search folded to a glyph box, as wide as the shortcuts
  searchGlyph:
    'glass-panel flex h-11 w-full items-center justify-center rounded-[var(--radius-lg)] border text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)]',
  // Glyph boxes under the search
  shortcuts: 'rail-shortcuts flex shrink-0 gap-2 px-4 pt-3',
  shortcut:
    'glass-panel flex h-11 flex-1 items-center justify-center rounded-[var(--radius-lg)] border text-[var(--color-ink)] transition-colors hover:text-[var(--color-ink-subtle)]',
  shortcutActive: 'shadow-[var(--shadow-md)]',
  // Unread note, painted in rail.css
  shortcutFresh: 'shortcut-fresh',
  // A live is on air, painted in rail.css
  shortcutLive: 'shortcut-live',
  shortcutIcon: 'size-5 shrink-0',
  // Pins footer down
  nav: 'rail-nav glide-host flex min-h-0 w-full flex-1 flex-col gap-4 overflow-y-auto px-4 pt-5 pb-4',
  navGroup: 'flex flex-col gap-2',
  navGroupLabel:
    'rail-fold group flex w-full items-center gap-1 px-3 pb-1 text-xs font-bold tracking-wide uppercase',
  // Greyed, fading toward the baseline like the page titles
  navGroupTitle:
    'bg-gradient-to-b from-[color-mix(in_srgb,var(--color-ink-subtle)_75%,transparent)] from-30% to-[color-mix(in_srgb,var(--color-ink-subtle)_30%,transparent)] bg-clip-text text-transparent',
  navGroupChevron:
    'h-4 w-4 shrink-0 opacity-70 transition-[transform,opacity] group-hover:opacity-100 group-focus-visible:opacity-100 md:h-3.5 md:w-3.5 md:opacity-0',
  navGroupChevronCollapsed: '-rotate-90',
  navGroupItems: 'flex flex-col gap-px',
  navLink:
    'group relative flex items-center gap-2.5 rounded-[var(--radius-lg)] px-3 py-1 text-sm font-medium text-[var(--color-ink)] active:bg-[var(--color-surface)]',
  navLinkActive: 'font-semibold text-[var(--color-ink)]',
  navLabel: 'rail-fold relative',
  // A creator is on air: red text breathing a soft glow
  navLabelLive: 'live-glow font-semibold text-[var(--color-live-400)]',
  navLiveAvatar:
    'absolute -right-1 -bottom-1 !size-7 ring-2 ring-[var(--color-surface-raised)] shadow-[var(--shadow-sm)]',
  // Elbow joins each page opened under a destination: straight down, then a tight turn
  subPage:
    'relative ml-[1.375rem] pl-5 before:absolute before:top-0 before:left-0 before:h-4 before:w-3.5 before:rounded-bl-[0.5rem] before:border-b-2 before:border-l-2 before:border-[var(--color-ink-subtle)]/60',
  // First level starts right under the destination glyph
  subPageRoot: '-mt-1.5',
  // Siblings hang from one trunk, each with its own elbow
  branches: 'relative ml-[1.375rem] flex flex-col pt-0.5',
  branch:
    'rail-branch relative pl-5 before:absolute before:top-0 before:left-0 before:h-4 before:w-3.5 before:rounded-bl-[0.5rem] before:border-b-2 before:border-l-2 before:border-[var(--color-ink-subtle)]/60 not-last:after:absolute not-last:after:top-4 not-last:after:bottom-0 not-last:after:left-0 not-last:after:border-l-2 not-last:after:border-[var(--color-ink-subtle)]/60',
  subLink:
    'flex h-8 items-center rounded-[var(--radius-md)] px-2 text-caption font-medium text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)]',
  subLinkActive: 'font-semibold text-[var(--color-ink)]',
  branchAvatar: 'mr-1.5 h-4! w-4! text-[0.5rem]!',
  navIcon: 'size-[1.125rem] shrink-0 transition-colors',
  navIconActive: 'text-[var(--color-ink)]',
  // Pulse on the live entry, bubble anchored beside it
  livePulse: 'rail-fold relative ml-auto flex size-2.5 shrink-0',
  livePulseRing: 'live-halo absolute inset-0 rounded-full bg-[var(--color-live-400)]',
  livePulseDot: 'relative size-full rounded-full bg-[var(--color-live-400)]',
  // Unseen mentions counted beside the page
  navBadge:
    'rail-fold ml-auto flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-danger)] text-xs font-bold text-[var(--color-on-solid)]',
  liveBubbleAnchor: 'fixed z-50 size-0',
  // Account footer
  footer: 'flex shrink-0 flex-col gap-2 px-4 pt-3',
  // Bare glyph row above the search
  toolbar: 'flex shrink-0 items-center gap-1 px-4 pb-3',
  toolbarButton:
    'flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)] active:scale-95',
  toolbarIcon: 'size-[1.125rem] shrink-0',
  // Profile box, bell on its right
  footerBox:
    'rail-footer-box glass-panel flex min-w-0 flex-1 flex-col rounded-[var(--radius-xl)] border p-1.5',
  // Folded rail: the portrait alone, centred
  footerBare: 'flex min-w-0 flex-1 justify-center',
  // Level switch heading the profile box, a rule under it
  footerSwitch: 'px-1 pt-1',
  footerRow: 'flex min-w-0 items-center gap-1',
  footerName: 'min-w-0 flex-1 truncate text-base font-semibold',
  footerActions: 'flex shrink-0 items-center gap-0.5',
  footerIcon: 'size-5 shrink-0',
  // Creator pick under the account row
  footerRule: 'mx-1 my-1.5 h-px bg-[var(--color-border)]',
  // Version under the nav
  version:
    'rail-fold mx-4 mt-2 mb-1 shrink-0 self-start rounded-[var(--radius-sm)] px-2 py-1 font-[family-name:var(--font-mono)] text-micro tracking-wide text-[var(--color-ink-subtle)] uppercase transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  // View tints need a page plate
  footerPlate:
    'rail-reset bg-[var(--color-surface-raised)] shadow-[var(--shadow-sm)] hover:bg-[var(--color-hover)]',
} as const

/**
 * Search launcher classes
 * @type {Record<string, string>}
 */

export const SEARCH_LAUNCHER = {
  bar: 'glass-panel flex w-full items-center gap-2.5 rounded-[var(--radius-lg)] px-3.5 py-3 text-left text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)]',
  // Slim bar beside the bell
  sheetBar:
    'glass-panel flex min-w-0 flex-1 items-center gap-2 rounded-[var(--radius-lg)] px-3 py-2 text-left text-sm text-[var(--color-ink-subtle)]',
  barLabel: 'flex-1 truncate text-body',
  // Memora brain in the bar
  brain: 'h-5 shrink-0',
} as const

/**
 * Shelf of badges under the status row
 * @type {Record<string, string>}
 */

export const MENU_SHELF = {
  shelf: 'flex flex-col gap-2 px-2 py-1.5',
  title: PROPERTY_LABEL,
  list: 'flex flex-col gap-0.5',
  item: 'flex items-center gap-2.5 px-1 py-1 text-sm font-semibold',
  glyph: 'size-6 shrink-0',
  name: 'min-w-0 truncate',
  empty: `text-sm ${EMPTY_VALUE}`,
} as const
