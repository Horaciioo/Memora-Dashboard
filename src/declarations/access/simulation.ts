/**
 * Methods a simulated view may send
 * @type {string[]}
 */

export const SIMULATION_SAFE_METHODS: string[] = ['GET', 'HEAD', 'OPTIONS']

/**
 * Routes a simulated view writes
 * @type {string[]}
 */

export const SIMULATION_OPEN_PATHS: string[] = [
  '/api/preferences',
  '/api/notifications',
  '/api/recap',
  // Reads a sentence
  '/api/assistant',
]
