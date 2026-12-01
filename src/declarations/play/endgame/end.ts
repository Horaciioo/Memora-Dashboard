/**
 * Copy of end of game page
 * @type {Record<string, string>}
 */

export const PLAY_END_COPY = {
  title: 'Fin de partie',
  podium: 'Podium',
  stats: 'Statistiques',
  duration: 'Durée',
  players: 'Joueurs',
  bots: 'Bots',
  youFinish: 'Tu finis',
  ofTotal: 'sur {total}',
  first: '1er',
  nth: '{place}e',
  levelUp: 'Niveau {level} !',
  tableTitle: 'La table',
  awardsTitle: 'Distinctions',
  trophiesTitle: 'Trophée débloqué !',
  trophiesMany: '{count} trophées débloqués !',
  careerTitle: 'Ta carrière ici',
  wins: 'Victoires',
  played: 'Parties',
  winRate: 'Taux de victoire',
  streak: 'Série en cours',
  bestStreak: 'Meilleure série',
  percent: '{value} %',
  announce: 'remporte la partie',
  itsYou: "C'est toi",
  over: 'Terminé',
  margin: 'Écart du podium',
  top: 'Meilleur score',
  xpTable: 'XP distribuée',
  xpValue: '{xp} XP',
  clock: '{minutes} min {seconds} s',
} as const

/**
 * Sizes of the end page
 * @type {Record<string, number>}
 */

export const PLAY_END_LIMITS = {
  // Titles shown
  awards: 3,
  // Trophies shown
  trophies: 3,
  // Places that get a medal
  podium: 3,
  // Win rate stored as share
  percent: 100,
} as const

/**
 * Career cells under the result
 * @type {ReadonlyArray<{ key: 'played' | 'wins' | 'winRate' | 'streak'; label: string }>}
 */

export const PLAY_END_CAREER = [
  { key: 'played', label: PLAY_END_COPY.played },
  { key: 'wins', label: PLAY_END_COPY.wins },
  { key: 'winRate', label: PLAY_END_COPY.winRate },
  { key: 'streak', label: PLAY_END_COPY.streak },
] as const

// Wait before the page builds
const INTRO_MS = 3400

/**
 * Build-up of the end page
 * @type {Record<string, number>}
 */

export const PLAY_END_TIMING = {
  intro: INTRO_MS,
  // Third place rises first
  third: INTRO_MS + 100,
  second: INTRO_MS + 550,
  first: INTRO_MS + 1100,
  // Cards of the side columns
  card: INTRO_MS + 400,
  cardStep: 260,
  // Awards & table figures of a card
  awardStep: 380,
  tileStep: 140,
  // Ranks 4 & after
  rest: INTRO_MS + 1700,
  actions: INTRO_MS + 2000,
  // Confetti falls once the winner stands
  confetti: INTRO_MS + 1600,
  // XP count & bar fill
  count: INTRO_MS + 900,
  // Time for XP count
  countMs: 1200,
  // Letters of the title
  letterStep: 45,
  careerStep: 90,
} as const
