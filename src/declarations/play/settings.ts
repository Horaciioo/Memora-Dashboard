import play from '@/configurations/play/play.json'
import { readInteger, readNode, readNumber } from '@/declarations/configurations/readers'
import { minGames, tournament } from '@/declarations/play/shared/tournament'

// Raw nodes
const xp = readNode(play.xp, 'play/play.xp')

const levels = readNode(play.levels, 'play/play.levels')

const rewards = readNode(play.rewards, 'play/play.rewards')

const privateGames = readNode(play.privateGames, 'play/play.privateGames')

const group = readNode(play.group, 'play/play.group')

const friends = readNode(play.friends, 'play/play.friends')

const admin = readNode(play.admin, 'play/play.admin')

const idle = readNode(play.idle, 'play/play.idle')

/**
 * Settings shared by every game
 * @type {Object}
 */

export const PLAY_SETTINGS = {
  xp: {
    win: readInteger(xp.win, { path: 'play/play.xp.win', fallback: 400, min: 0 }),
    draw: readInteger(xp.draw, { path: 'play/play.xp.draw', fallback: 200, min: 0 }),
    loss: readInteger(xp.loss, { path: 'play/play.xp.loss', fallback: 100, min: 0 }),
    firstGameMultiplier: readNumber(xp.firstGameMultiplier, {
      path: 'play/play.xp.firstGameMultiplier',
      fallback: 2,
      min: 1,
    }),
    // Extra share on a game's first win
    firstWinBonus: readNumber(xp.firstWinBonus, {
      path: 'play/play.xp.firstWinBonus',
      fallback: 0.2,
      min: 0,
    }),
  },
  levels: {
    max: readInteger(levels.max, { path: 'play/play.levels.max', fallback: 150000, min: 1 }),
    base: readInteger(levels.base, { path: 'play/play.levels.base', fallback: 320, min: 1 }),
    step: readInteger(levels.step, { path: 'play/play.levels.step', fallback: 32, min: 0 }),
  },
  tournament: {
    minGames,
    maxGames: readInteger(tournament.maxGames, {
      path: 'play/play.tournament.maxGames',
      fallback: 9,
      min: minGames,
    }),
    bonusPerGame: readNumber(tournament.bonusPerGame, {
      path: 'play/play.tournament.bonusPerGame',
      fallback: 0.5,
      min: 0,
    }),
  },
  rewards: {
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
  },
  group: {
    nameMax: readInteger(group.nameMax, { path: 'play/play.group.nameMax', fallback: 40, min: 3 }),
    sizeMax: readInteger(group.sizeMax, { path: 'play/play.group.sizeMax', fallback: 12, min: 2 }),
    perPlayerMax: readInteger(group.perPlayerMax, {
      path: 'play/play.group.perPlayerMax',
      fallback: 5,
      min: 1,
    }),
    messageMax: readInteger(group.messageMax, {
      path: 'play/play.group.messageMax',
      fallback: 500,
      min: 20,
    }),
    messagesShown: readInteger(group.messagesShown, {
      path: 'play/play.group.messagesShown',
      fallback: 60,
      min: 10,
    }),
  },
  friends: {
    max: readInteger(friends.max, { path: 'play/play.friends.max', fallback: 100, min: 1 }),
    searchMin: readInteger(friends.searchMin, {
      path: 'play/play.friends.searchMin',
      fallback: 2,
      min: 1,
    }),
    searchSize: readInteger(friends.searchSize, {
      path: 'play/play.friends.searchSize',
      fallback: 8,
      min: 1,
    }),
  },
  privateGames: {
    codeLength: readInteger(privateGames.codeLength, {
      path: 'play/play.privateGames.codeLength',
      fallback: 6,
      min: 4,
    }),
    recentDays: readInteger(privateGames.recentDays, {
      path: 'play/play.privateGames.recentDays',
      fallback: 14,
      min: 1,
    }),
    recentListSize: readInteger(privateGames.recentListSize, {
      path: 'play/play.privateGames.recentListSize',
      fallback: 12,
      min: 1,
    }),
  },
  lobbyIdleMinutes: readInteger(play.lobbyIdleMinutes, {
    path: 'play/play.lobbyIdleMinutes',
    fallback: 30,
    min: 1,
  }),
  idle: {
    gameMinutes: readInteger(idle.gameMinutes, {
      path: 'play/play.idle.gameMinutes',
      fallback: 15,
      min: 1,
    }),
    emptyTableMinutes: readInteger(idle.emptyTableMinutes, {
      path: 'play/play.idle.emptyTableMinutes',
      fallback: 3,
      min: 1,
    }),
    awaySeconds: readInteger(idle.awaySeconds, {
      path: 'play/play.idle.awaySeconds',
      fallback: 20,
      min: 1,
    }),
    lostNoticeSeconds: readInteger(idle.lostNoticeSeconds, {
      path: 'play/play.idle.lostNoticeSeconds',
      fallback: 3,
      min: 1,
    }),
  },
  seatColors: readInteger(play.seatColors, { path: 'play/play.seatColors', fallback: 15, min: 2 }),
  admin: {
    maxXpChange: readInteger(admin.maxXpChange, {
      path: 'play/play.admin.maxXpChange',
      fallback: 10000,
      min: 1,
    }),
    maxCounter: readInteger(admin.maxCounter, {
      path: 'play/play.admin.maxCounter',
      fallback: 100000,
      min: 1,
    }),
    logSize: readInteger(admin.logSize, {
      path: 'play/play.admin.logSize',
      fallback: 150,
      min: 1,
    }),
    maxSelection: readInteger(admin.maxSelection, {
      path: 'play/play.admin.maxSelection',
      fallback: 200,
      min: 1,
    }),
  },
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
