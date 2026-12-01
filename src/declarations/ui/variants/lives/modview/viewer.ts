/**
 * Viewer card
 * @type {Record<string, string>}
 */

export const MODVIEW_USER = {
  panel:
    'course-pop absolute inset-y-0 right-0 z-40 flex w-full max-w-sm flex-col overflow-hidden rounded-[var(--radius-sm)] bg-[var(--twitch-background)] shadow-[var(--shadow-md)]',
  // Takes the column of the sanctions and the watch list, never the chat
  docked:
    'relative flex min-h-0 shrink-0 flex-col overflow-hidden rounded-[var(--radius-sm)] bg-[var(--twitch-background)] transition-[width] duration-300 ease-out motion-reduce:transition-none',
  close: 'absolute top-2 right-2',
  head: 'relative isolate flex min-h-28 flex-col items-center justify-end gap-1.5 overflow-hidden px-4 pt-4 pb-3 text-center',
  // Channel banner behind the identity, faded into the card
  banner:
    'absolute inset-0 -z-10 h-full w-full object-cover opacity-60 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]',
  portrait: '!h-14 !w-14 shrink-0 ring-2 ring-[var(--twitch-background)]',
  identity: 'relative z-10 flex max-w-full items-center justify-center gap-3',
  identityLink: 'transition-opacity hover:opacity-80',
  name: 'min-w-0 truncate text-2xl font-bold tracking-tight',
  watch: 'mt-1',
  tabs: 'relative mt-4 flex flex-nowrap items-center justify-center gap-0.5 px-2 pb-3',
  // Box gliding under the open tab
  tabBox:
    'pointer-events-none absolute top-0 left-0 rounded-full bg-[var(--twitch-head)] opacity-0',
  tab: 'relative rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap text-[var(--twitch-muted)] transition-colors hover:text-[var(--color-ink)]',
  tabOn: 'text-[var(--color-ink)]',
  // Bold button version, for the lists inside the box
  buttons: 'relative grid auto-cols-fr grid-flow-col gap-2 px-3 pb-3',
  buttonBox:
    'pointer-events-none absolute top-0 left-0 rounded-[var(--radius-md)] bg-[color-mix(in_oklab,var(--color-ink-accent)_30%,transparent)] opacity-0',
  button:
    'relative rounded-[var(--radius-md)] bg-[color-mix(in_oklab,var(--color-ink)_8%,transparent)] px-3 py-2 text-sm font-bold text-[var(--twitch-muted)] transition-colors hover:text-[var(--color-ink)]',
  stats:
    'mx-4 mb-8 grid auto-cols-fr grid-flow-col divide-x divide-[color-mix(in_oklab,var(--color-ink)_22%,transparent)] rounded-[var(--radius-md)] bg-[var(--twitch-head)] py-3',
  stat: 'flex min-w-0 items-center justify-center gap-3 px-2',
  statIcon: 'h-6 w-6',
  statValue: 'text-2xl leading-none font-bold tabular-nums',
  body: 'flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-4',
  section: 'flex flex-col gap-8',
  label: 'text-xs font-bold tracking-wide text-[var(--color-ink-accent)] uppercase',
  messages:
    'flex max-h-60 flex-col overflow-y-auto rounded-[var(--radius-md)] bg-[var(--twitch-head)] px-3 py-1',
  message:
    'relative py-2 text-sm leading-snug break-words after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[color-mix(in_oklab,var(--color-ink)_22%,transparent)] last:after:hidden',
  empty: 'text-xs text-[var(--twitch-muted)] italic',
  comment:
    'min-h-24 w-full resize-none rounded-[var(--radius-md)] bg-[var(--twitch-head)] px-3 py-2 text-sm outline-none placeholder:text-[var(--twitch-muted)] focus:ring-2 focus:ring-[var(--color-pick)] disabled:opacity-50',
  commentHead: 'flex items-baseline justify-between gap-2',
  commentAuthor: 'text-sm font-bold text-[var(--color-ink-accent)]',
  commentDate: 'shrink-0 text-xs text-[var(--twitch-muted)]',
  commentBody: 'text-sm break-words whitespace-pre-wrap',
  group: 'flex flex-col gap-3',
  groupHead:
    'flex items-center justify-center gap-1.5 text-xs font-bold text-[var(--twitch-muted)]',
  groupIcon: 'h-4 w-4',
  presets: 'grid grid-cols-3 gap-2',
  presetWide: 'col-span-3',
  preset:
    'rounded-[var(--radius-md)] bg-[var(--twitch-head)] py-2.5 text-center text-xs font-bold transition-colors hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-40',
  actions: 'grid grid-cols-2 gap-2',
  // Base measure: preset tile
  measure:
    'rounded-[var(--radius-md)] px-2 py-2.5 text-center text-xs font-bold transition-colors hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-40',
  measureOn: 'bg-[var(--color-pick)]',
  measureNeutral: 'bg-[var(--twitch-head)]',
  // Warning tile: blue, full width
  measureWarn:
    'col-span-2 bg-[color-mix(in_oklab,var(--color-info)_40%,var(--twitch-head))] text-[var(--color-ink)] hover:brightness-110',
  actionWide: 'col-span-2',
  lock: 'text-xs text-[var(--twitch-muted)]',
  // Situation: figures and gestures scroll above, the lists take the rest
  situation: 'flex flex-1 flex-col',
  // Metrics and open tab scroll together
  scroll: 'flex min-h-0 flex-1 flex-col overflow-y-auto',
  gestures: 'flex flex-col gap-8 px-4 pb-8',
  statRow: 'flex items-center justify-center gap-1.5',
  banBox:
    'rounded-[var(--radius-md)] bg-[color-mix(in_oklab,var(--color-danger)_16%,var(--twitch-head))] px-3 py-2.5 text-sm leading-snug font-semibold',
  listsTitle:
    'mx-4 mb-3 flex items-center justify-center text-xs font-bold text-[var(--twitch-muted)]',
  lists:
    'mx-4 mb-8 flex min-h-64 flex-1 flex-col overflow-hidden rounded-[var(--radius-md)] bg-[var(--twitch-head)] pt-3',
  listBody: 'min-h-0 flex-1 overflow-y-auto px-4 py-2',
  dayHead:
    'sticky top-0 z-10 -mx-4 mt-4 mb-1 flex items-center gap-3 bg-[var(--twitch-head)] px-4 py-2 text-xs font-bold tracking-wide text-[var(--color-ink-accent)] uppercase before:h-px before:flex-1 before:bg-current before:opacity-30 after:h-px after:flex-1 after:bg-current after:opacity-30 first:mt-0',
  line: 'flex items-start gap-2 py-1 text-sm leading-snug break-words',
  lineRemoved: 'opacity-50',
  // Hour on the left, aligned with the first row of text
  lineTime:
    'shrink-0 pt-px font-[family-name:var(--font-mono)] text-micro text-[var(--twitch-muted)] tabular-nums',
  // Sanction among the messages, tinted by its kind
  lineSanction: 'font-bold',
  // Kind without a tint of its own
  lineSanctionPlain: 'text-[var(--color-ink)]',
  lineHold: 'text-[var(--color-ink-accent)]',
  // Moderator portrait beside their gesture
  face: 'align-middle',
  faceTarget: 'inline-flex rounded-full',
  lineFace: '-my-1 ml-2',
  lineTag: 'ml-1.5 text-xs font-bold text-[var(--twitch-muted)]',
  more: 'mx-auto my-2 block text-xs font-bold text-[var(--color-ink-accent)] hover:underline',
  note: 'pb-2 text-xs text-[var(--twitch-muted)]',
  sanction:
    'relative flex flex-col gap-1 py-3 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[color-mix(in_oklab,var(--color-ink)_14%,transparent)] last:after:hidden',
  sanctionHead: 'flex items-baseline justify-between gap-3',
  sanctionBy: 'flex shrink-0 items-center gap-2',
  sanctionDate: 'shrink-0 text-xs font-bold tabular-nums text-[var(--twitch-muted)]',
  sanctionTag: 'min-w-0 text-sm font-bold',
  sanctionReason: 'text-sm leading-snug break-words',
  sanctionLink: 'w-fit text-left text-xs font-bold text-[var(--color-ink-accent)] hover:underline',
  sanctionQuote:
    'rounded-[var(--radius-sm)] bg-[color-mix(in_oklab,var(--color-ink)_8%,transparent)] px-2.5 py-1.5 text-sm break-words',
  notes: 'flex flex-1 flex-col gap-4 p-4',
} as const

/**
 * History view standing where the connected list was
 * @type {Record<string, string>}
 */

export const MODVIEW_HISTORY = {
  empty: 'text-xs text-[var(--color-ink-subtle)] italic',
  viewer:
    'flex flex-col gap-1 rounded-[var(--radius-lg)] border border-[var(--color-border)] px-3 py-2',
  viewerHead: 'flex flex-wrap items-center gap-2',
  name: 'text-sm font-bold hover:underline',
  line: 'text-xs text-[var(--color-ink-subtle)]',
  propose: 'self-start',
  past: 'flex flex-col gap-0.5 border-t border-[var(--color-border)] pt-1.5',
  tag: 'text-micro font-bold tracking-wide uppercase',
  tagPanel: 'text-[var(--color-success)]',
  tagOff: 'text-[var(--color-caution)]',
} as const

/**
 * Inspect Mod card and Focus banner
 * @type {Record<string, string>}
 */

export const MODVIEW_INSPECT = {
  body: 'flex flex-col gap-4 p-3',
  hint: 'text-xs text-[var(--twitch-muted)]',
  team: 'flex flex-col rounded-[var(--radius-md)] bg-[var(--twitch-head)] px-1 py-1',
  item: 'relative after:absolute after:inset-x-3 after:bottom-0 after:h-px after:bg-[color-mix(in_oklab,var(--color-ink)_22%,transparent)] last:after:hidden',
  pick: 'flex w-full cursor-pointer items-center gap-3 rounded-[var(--radius-md)] px-2 py-2 text-left transition-colors hover:bg-[color-mix(in_oklab,var(--color-ink)_14%,transparent)] focus-visible:bg-[color-mix(in_oklab,var(--color-ink)_14%,transparent)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  pickName: 'min-w-0 flex-1 truncate text-sm font-semibold',
  pickIcon: 'h-4 w-4 shrink-0 text-[var(--twitch-muted)]',
  head: 'relative flex flex-col items-center gap-1.5 pt-1 text-center',
  back: 'absolute top-0 left-0',
  name: 'max-w-full truncate text-xl font-bold tracking-tight',
  stats:
    'grid auto-cols-fr grid-flow-col divide-x divide-[color-mix(in_oklab,var(--color-ink)_22%,transparent)] rounded-[var(--radius-md)] bg-[var(--twitch-head)] py-3',
  stat: 'flex min-w-0 flex-col items-center gap-1 px-2 text-center',
  statIcon: 'h-6 w-6',
  statValue: 'text-sm leading-tight font-bold tabular-nums',
  section: 'flex flex-col gap-2',
  label: 'text-xs font-bold tracking-wide text-[var(--color-ink-accent)] uppercase',
  target: 'text-sm font-bold uppercase',
  empty: 'text-xs text-[var(--twitch-muted)] italic',
  warn: 'text-xs font-semibold text-[var(--color-danger)]',
  frame: 'focus-frame pointer-events-none fixed inset-0 z-[70]',
  svg: 'absolute inset-0 size-full overflow-visible',
  glow: 'focus-glow absolute inset-0',
  dock: 'fixed right-4 bottom-4 z-[71] cursor-grab touch-none select-none active:cursor-grabbing',
  box: 'focus-float flex flex-col gap-0.5 rounded-[var(--radius-lg)] bg-gradient-to-br from-[var(--focus-tone)] to-[var(--focus-tone-soft)] px-5 py-2.5 text-white shadow-[0_18px_28px_-6px_color-mix(in_srgb,var(--focus-tone)_45%,transparent),0_6px_10px_-2px_rgb(0_0_0/0.3)] [text-shadow:0_1px_2px_rgb(0_0_0/0.25)]',
  boxTitle: 'text-sm font-bold',
  boxToggle: 'flex cursor-pointer items-center gap-1.5 text-xs font-medium',
} as const
