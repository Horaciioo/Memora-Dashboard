import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'
import { TEAM_ROLES } from '@/declarations/modview/settings/roles'
import type { ChatTier } from '@/types/live/chat'
import type { ModActTone } from '@/types/live/actions'

/**
 * Moderator actions
 * @type {Record<string, string>}
 */

export const MODVIEW_FEED = {
  // Line of the moderator followed in Focus mode
  whoFocus: 'font-bold !text-[var(--color-apple-green)]',
  focusTag:
    'ml-1.5 rounded-[var(--radius-xs)] bg-[color-mix(in_oklab,var(--color-apple-green)_62%,var(--color-surface-raised))] px-1 py-px align-middle text-[0.625rem] leading-none font-bold tracking-wide text-white uppercase',
  count: 'px-3 pt-2 text-xs font-bold text-[var(--color-ink-subtle)]',
  list: 'flex flex-col',
  // Row holding the filter of a list
  filter: 'border-b border-[var(--color-border)] px-3 py-2',
  item: 'relative flex gap-2.5 px-3 py-2.5 after:absolute after:inset-x-3 after:bottom-0 after:h-px after:bg-[color-mix(in_oklab,var(--color-ink)_22%,transparent)] last:after:hidden',
  itemPending: 'opacity-60',
  icon: 'mt-0.5 h-5 w-5 shrink-0',
  main: 'flex min-w-0 flex-1 flex-col gap-0.5 text-sm',
  target: 'w-fit font-bold underline underline-offset-2 hover:text-[var(--color-brand-800)]',
  line: 'text-[var(--color-ink-subtle)]',
  who: 'font-semibold text-[var(--color-ink)]',
  whoLink: 'cursor-pointer font-semibold text-[var(--color-ink)] hover:underline',
  quote:
    'mt-1 rounded-[var(--radius-md)] bg-[var(--color-surface-sunken)] px-2 py-1 text-xs [overflow-wrap:anywhere]',
  flagged: 'rounded-[2px] bg-[var(--twitch-flag)] px-0.5 text-inherit',
  // Own colour of a personal word, set as --tint
  tinted:
    'rounded-[2px] bg-[color-mix(in_srgb,var(--tint)_32%,transparent)] px-0.5 text-inherit underline decoration-[var(--tint)] decoration-2 underline-offset-2',
  // Text of a shared word, set as --tint
  inked: 'bg-transparent font-semibold text-[var(--tint)]',
  category: `${PROPERTY_LABEL} text-[var(--color-ink-subtle)]`,
  actions: 'mt-1.5 flex flex-wrap gap-2',
} as const

/**
 * Action verb colours
 * @type {Record<ModActTone, string>}
 */

export const MODVIEW_VERB: Record<ModActTone, string> = {
  danger: 'font-bold text-[var(--color-danger)]',
  caution: 'font-bold text-[var(--color-caution)]',
  success: 'font-bold text-[var(--color-success)]',
  info: 'font-bold text-[var(--color-info)]',
}

/**
 * Chat name colours by tier
 * @type {Record<ChatTier, string>}
 */

export const MODVIEW_TIER: Record<ChatTier, string> = {
  creator: 'gold-shimmer font-bold',
  admin: `${TEAM_ROLES.admin.tone} font-extrabold`,
  responsable: `${TEAM_ROLES.responsable.tone} font-extrabold`,
  moderator: `${TEAM_ROLES.moderator.tone} font-extrabold`,
  viewer: 'text-[var(--page-ink-subtle)]',
}
