import { NEST_TINT } from '@/declarations/ui/nest'

/**
 * Boxes in a box: groups on slightly raised cards inside one panel
 * @type {Record<string, string>}
 */

export const NESTED_BOX = {
  // Outer panel padding and gap between groups
  frame: 'flex flex-col gap-2.5 p-2.5',
  // Panel colour tinted by ink, so it reads on any palette and in rail context
  group: `glide-host nest-rows flex flex-col gap-0.5 rounded-[var(--radius-lg)] ${NEST_TINT} p-1`,
} as const
