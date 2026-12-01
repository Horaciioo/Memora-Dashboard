import play from '@/declarations/play/shared/file'
import { readInteger, readNode, readNumber } from '@/declarations/configurations/readers'

const rewards = readNode(play.rewards, 'play/play.rewards')

// Play rewards settings
export const PLAY_REWARDS_SETTINGS = {
  minPlayers: readInteger(rewards.minPlayers, {
    path: 'play/play.rewards.minPlayers',
    fallback: 2,
    min: 1,
  }),
  minSeconds: readInteger(rewards.minSeconds, {
    path: 'play/play.rewards.minSeconds',
    fallback: 60,
    min: 0,
  }),
  // XP kept beside a bot
  botXpRatio: readNumber(rewards.botXpRatio, {
    path: 'play/play.rewards.botXpRatio',
    fallback: 0.4,
    min: 0,
    max: 1,
  }),
}
