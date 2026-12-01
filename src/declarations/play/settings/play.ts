import play from '@/declarations/play/shared/file'
import { readInteger } from '@/declarations/configurations/readers'
import { PLAY_XP_SETTINGS } from '@/declarations/play/settings/xp'
import { PLAY_LEVELS_SETTINGS } from '@/declarations/play/settings/levels'
import { PLAY_TOURNAMENT_SETTINGS } from '@/declarations/play/settings/tournament'
import { PLAY_REWARDS_SETTINGS } from '@/declarations/play/settings/rewards'
import { PLAY_GROUP_SETTINGS } from '@/declarations/play/settings/group'
import { PLAY_FRIENDS_SETTINGS } from '@/declarations/play/settings/friends'
import { PLAY_PRIVATE_GAMES_SETTINGS } from '@/declarations/play/settings/privateGames'
import { PLAY_IDLE_SETTINGS } from '@/declarations/play/settings/idle'
import { PLAY_ADMIN_SETTINGS } from '@/declarations/play/settings/admin'

/**
 * Settings shared by every game
 * @type {Object}
 */

export const PLAY_SETTINGS = {
  xp: PLAY_XP_SETTINGS,
  levels: PLAY_LEVELS_SETTINGS,
  tournament: PLAY_TOURNAMENT_SETTINGS,
  rewards: PLAY_REWARDS_SETTINGS,
  group: PLAY_GROUP_SETTINGS,
  friends: PLAY_FRIENDS_SETTINGS,
  privateGames: PLAY_PRIVATE_GAMES_SETTINGS,
  lobbyIdleMinutes: readInteger(play.lobbyIdleMinutes, {
    path: 'play/play.lobbyIdleMinutes',
    fallback: 30,
    min: 1,
  }),
  idle: PLAY_IDLE_SETTINGS,
  seatColors: readInteger(play.seatColors, { path: 'play/play.seatColors', fallback: 15, min: 2 }),
  admin: PLAY_ADMIN_SETTINGS,
  leaderboardSize: readInteger(play.leaderboardSize, {
    path: 'play/play.leaderboardSize',
    fallback: 20,
    min: 1,
  }),
  sidebarGames: readInteger(play.sidebarGames, {
    path: 'play/play.sidebarGames',
    fallback: 1,
    min: 1,
  }),
  everyoneCooldownMinutes: readInteger(play.everyoneCooldownMinutes, {
    path: 'play/play.everyoneCooldownMinutes',
    fallback: 10,
    min: 1,
  }),
  historySize: readInteger(play.historySize, {
    path: 'play/play.historySize',
    fallback: 30,
    min: 1,
  }),
  historyPage: readInteger(play.historyPage, {
    path: 'play/play.historyPage',
    fallback: 15,
    min: 1,
  }),
  profileRecent: readInteger(play.profileRecent, {
    path: 'play/play.profileRecent',
    fallback: 5,
    min: 1,
  }),
  feedRecent: readInteger(play.feedRecent, {
    path: 'play/play.feedRecent',
    fallback: 5,
    min: 1,
  }),
  cardRecent: readInteger(play.cardRecent, {
    path: 'play/play.cardRecent',
    fallback: 3,
    min: 1,
  }),
  profileTopGames: readInteger(play.profileTopGames, {
    path: 'play/play.profileTopGames',
    fallback: 3,
    min: 1,
  }),
}
