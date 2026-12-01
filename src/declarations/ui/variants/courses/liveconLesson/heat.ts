/**
 * A sanction as a chip, from cold to hot: a removal is blue, a ban is red
 * @type {Record<string, string>}
 */

export const COURSE_HEAT = {
  chip: 'rounded-[var(--radius-md)] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--heat)_88%,var(--color-media-shade)),color-mix(in_srgb,var(--heat)_70%,var(--color-media-shade)))] px-3 py-1.5 text-base font-bold text-[var(--color-on-media)]',
  // Cold to hot
  steps: [
    '[--heat:var(--color-sky-600)]',
    '[--heat:var(--color-apple-green)]',
    '[--heat:var(--color-caution)]',
    '[--heat:var(--color-apple-orange)]',
    '[--heat:color-mix(in_srgb,var(--color-apple-orange)_45%,var(--color-apple-red))]',
    '[--heat:var(--color-apple-red)]',
  ],
  // A note that is not a sanction
  none: '[--heat:var(--color-neutral)]',
} as const
