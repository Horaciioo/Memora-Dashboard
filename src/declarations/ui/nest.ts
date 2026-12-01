/**
 * Nested box tint: panel colour mixed with ink, shared by every grouped surface
 * @type {string}
 */

export const NEST_TINT =
  'bg-[color-mix(in_srgb,var(--color-ink)_var(--nest-strength),var(--color-surface-raised))]'

/**
 * Neutral box of a quote or an aside, same padding everywhere
 * @type {string}
 */

export const NEST_QUOTE =
  'rounded-[var(--radius-lg)] bg-[color-mix(in_srgb,var(--color-ink)_6%,transparent)] px-4 py-3'

/** @type {string} */

export const NEST_QUOTE_COMPACT =
  'rounded-[var(--radius-lg)] bg-[color-mix(in_srgb,var(--color-ink)_6%,transparent)] px-3 py-2'
