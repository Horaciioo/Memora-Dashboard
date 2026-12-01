import type { PlayVoteStepSpec } from '@/declarations/play/shared/votes'
import type { PlayVoteSettings } from '@/declarations/play/shared/votes'
import { countStep, voteCountsOf } from '@/declarations/play/voteCounts'
import { STOPGO_SETTINGS } from '@/declarations/play/stopgo/settings'

// StopGo launch vote steps
export const STOPGO_VOTE_STEPS: PlayVoteStepSpec[] = [
  countStep('target', STOPGO_SETTINGS.targets, STOPGO_SETTINGS.target, {
    title: 'Distance',
    lead: 'Jusqu’où court la course ?',
    label: (km) => `${km} km`,
    hint: (km) => {
      const maps = Math.round(km / STOPGO_SETTINGS.mapKm)

      return `${maps} ${maps > 1 ? 'cartes' : 'carte'} de route, arrivée pile.`
    },
  }),
  countStep(
    'turnSeconds',
    voteCountsOf('stopgo', 'turnSeconds', [20, 30, 45]),
    STOPGO_SETTINGS.turnSeconds.initial,
    {
      title: 'Minuteur',
      lead: 'Combien de temps pour jouer un tour ?',
      label: (seconds) => `${seconds} s`,
      hint: (seconds) =>
        seconds < STOPGO_SETTINGS.turnSeconds.initial
          ? 'Une course nerveuse.'
          : seconds > STOPGO_SETTINGS.turnSeconds.initial
            ? 'Le temps de réfléchir.'
            : 'Le rythme habituel.',
    }
  ),
]

// StopGo launch vote settings
export const STOPGO_VOTE_SETTINGS: PlayVoteSettings = (chosen) => ({
  target: Number(chosen.target),
  turnSeconds: Number(chosen.turnSeconds),
})
