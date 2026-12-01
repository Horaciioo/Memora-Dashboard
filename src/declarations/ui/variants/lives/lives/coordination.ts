import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Coordinator requests on the home and seats on a live
 * @type {Record<string, string>}
 */

export const LIVE_COORDINATION = {
  label: PROPERTY_LABEL,
  lead: 'text-body font-bold tracking-tight',
  meta: 'text-sm text-[var(--color-ink-subtle)]',
  times: 'grid grid-cols-1 gap-3 sm:grid-cols-2',
  timeField: 'flex flex-col gap-1.5',
  timeLabel: PROPERTY_LABEL,
  // Seats listed on a live
  // Two per line, a vertical divider between them
  seats: 'grid grid-cols-1 gap-y-4 sm:grid-cols-2',
  seat: 'flex min-w-0 items-center gap-3 sm:odd:border-r sm:odd:border-[var(--color-border)] sm:odd:pr-4 sm:even:pl-4 sm:odd:last:border-r-0',
  seatText: 'flex min-w-0 flex-col',
  seatName: 'truncate font-bold tracking-tight',
  seatMeta: 'text-xs text-[var(--color-ink-subtle)]',
  seatWindow: 'italic',
  // Several coordinators on the poster: portraits piled, one line for all
  pile: 'flex flex-col items-center gap-2',
  seatMuted: 'opacity-60',
  gap: 'mt-4 rounded-[var(--radius-lg)] bg-gradient-to-br from-red-500 via-red-600 to-red-800 px-4 py-3 text-sm font-bold text-white shadow-[var(--shadow-md)] ring-1 ring-white/30 ring-inset',
} as const
