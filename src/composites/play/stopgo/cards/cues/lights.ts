import type { StopGoBoardView } from '@/core/lib/play/stopgo'

export type StopGoLight = 'green' | 'red' | 'broken'

/**
 * Car light red at no go
 * @param {StopGoBoardView['players'][number]} player - Car
 * @return {StopGoLight} - Light
 */

export const lightOf = (player: StopGoBoardView['players'][number]): StopGoLight => {
  if (player.hazards.includes('red') || (!player.isGreen && !player.shields.includes('siren'))) {
    return 'red'
  }

  return player.isMoving ? 'green' : 'broken'
}
