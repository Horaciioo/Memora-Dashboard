/**
 * Hub & room ground of Stop & Go
 * @type {Object}
 */

export const STOPGO_HUB = {
  ground: 'play-road',
} as const

/**
 * Car colour
 * @type {string}
 */

export type StopGoCarColor = 'red' | 'blue' | 'green' | 'yellow'
