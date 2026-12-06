/**
 * Christmas decor classes
 * @type {Record<string, string>}
 */

export const CHRISTMAS = {
  snow: 'xmas-snow pointer-events-none absolute inset-0 overflow-hidden',
  frameSnow: 'xmas-snow xmas-snow-frame pointer-events-none fixed inset-0 overflow-hidden',
  flake: 'xmas-flake',
  hat: 'xmas-hat pointer-events-none absolute overflow-visible',
  sky: 'xmas-sky pointer-events-none absolute inset-0 overflow-hidden',
  village: 'xmas-village pointer-events-none absolute inset-x-0 bottom-0 h-full',
  badge: 'xmas-badge absolute',
  badgeMark: 'relative h-full w-full object-contain',
} as const
