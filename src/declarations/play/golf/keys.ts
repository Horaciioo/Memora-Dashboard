/**
 * Keyboard of the golf course
 * @type {Record<string, readonly string[]>}
 */

export const GOLF_KEYS = {
  left: ['ArrowLeft', 'KeyA'],
  right: ['ArrowRight', 'KeyD'],
  zoomIn: ['ArrowUp', 'KeyW'],
  zoomOut: ['ArrowDown', 'KeyS'],
  pitchUp: ['KeyE', 'PageUp'],
  pitchDown: ['KeyQ', 'PageDown'],
  overview: ['Space'],
  // Free flight up & down
  rise: ['Space'],
  sink: ['ShiftLeft', 'ShiftRight'],
  cancel: ['Escape'],
} as const
