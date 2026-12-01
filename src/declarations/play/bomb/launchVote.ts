import type { PlayVoteStepSpec } from '@/declarations/play/shared/votes'
import type { PlayVoteSettings } from '@/declarations/play/shared/votes'
import { BOMB_SETUP_COPY } from '@/declarations/play/bomb/copy'
import { BOMB_SETTINGS } from '@/declarations/play/bomb/settings'
import type { BombLevel } from '@/declarations/play/bomb/settings'
import { countStep, voteCountsOf } from '@/declarations/play/voteCounts'
import { formatNumber } from '@/utils/format/numbers'
import { BOMB_LEVEL_ICONS } from '@/declarations/play/bomb/levelIcons'

// Bomb launch vote steps
export const BOMB_VOTE_STEPS: PlayVoteStepSpec[] = [
  {
    key: 'difficulty',
    title: BOMB_SETUP_COPY.dictionary,
    lead: 'Quelle taille de dictionnaire pour les syllabes ?',
    initial: BOMB_SETTINGS.difficulty,
    choices: (Object.keys(BOMB_SETTINGS.wordsPerPrompt) as BombLevel[]).map((level, index) => ({
      key: level,
      label: BOMB_SETUP_COPY[level],
      hint: `Des syllabes présentes dans +${formatNumber(BOMB_SETTINGS.wordsPerPrompt[level])} mots.`,
      icon: BOMB_LEVEL_ICONS[index],
    })),
  },
  countStep('lives', voteCountsOf('bomb', 'lives', [1, 2, 3]), BOMB_SETTINGS.startLives.initial, {
    title: 'Vies',
    lead: 'Combien de vies au départ ?',
    label: (count) => (count > 1 ? `${count} vies` : '1 vie'),
    hint: (count) =>
      count > 1 ? `Chacun démarre avec ${count} vies.` : 'Une explosion et c’est fini.',
  }),
  countStep(
    'minTurn',
    voteCountsOf('bomb', 'minTurnSeconds', [2, 5, 10]),
    BOMB_SETTINGS.minTurnSeconds.initial,
    {
      title: BOMB_SETUP_COPY.minTurn,
      lead: 'Combien de temps garde-t-on avant que la bombe explose ?',
      label: (count) => `${count} s`,
      hint: (count) => `Au moins ${count} secondes pour trouver un mot.`,
    }
  ),
]

// Bomb launch vote settings
export const BOMB_VOTE_SETTINGS: PlayVoteSettings = (chosen) => ({
  difficulty: chosen.difficulty,
  startLives: Number(chosen.lives),
  minTurnSeconds: Number(chosen.minTurn),
})
