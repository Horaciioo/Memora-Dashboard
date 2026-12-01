import type { PlayVoteStepSpec } from '@/declarations/play/shared/votes'
import type { PlayVoteSettings } from '@/declarations/play/shared/votes'
import { NAVAL_MODE_COPY } from '@/declarations/play/naval/copy'
import { NAVAL_MAPS, NAVAL_RANDOM_MAP, navalMapSize } from '@/declarations/play/naval/maps'
import { NavalModes } from '@/utils/constants/games/naval'
import { onOff } from '@/declarations/play/shared/votes'

// Naval launch vote steps
export const NAVAL_VOTE_STEPS: PlayVoteStepSpec[] = [
  {
    key: 'mode',
    title: 'Mode',
    lead: 'Tournoi ou chacun pour soi ?',
    // Two captains always duel
    isAsked: (seated) => seated > 2,
    choices: [NavalModes.Bracket, NavalModes.Melee].map((mode) => ({
      key: mode,
      label: NAVAL_MODE_COPY[mode].title,
      hint: NAVAL_MODE_COPY[mode].note,
    })),
  },
  {
    key: 'map',
    title: 'Carte',
    lead: 'Sur quelle mer on se bat ?',
    choices: [
      ...NAVAL_MAPS.keys.map((key) => ({
        key,
        label: NAVAL_MAPS.label(key),
        hint: `${navalMapSize(key)}. ${NAVAL_MAPS.get(key).tagline}`,
      })),
      {
        key: NAVAL_RANDOM_MAP,
        label: 'Au hasard',
        hint: 'Une carte tirée au sort au lancement.',
        icon: 'help',
      },
    ],
  },
  {
    key: 'hitReplay',
    title: 'Touché, on rejoue',
    lead: 'Un tir qui touche en donne-t-il un autre ?',
    choices: onOff(
      { label: 'On rejoue', hint: 'Un tir qui touche un navire donne un tir de plus.' },
      { label: 'On passe la main', hint: 'Un tir par tour, touché ou non.' }
    ),
  },
]

// Naval launch vote settings
export const NAVAL_VOTE_SETTINGS: PlayVoteSettings = (chosen, seated) => ({
  mode: seated > 2 ? chosen.mode : NavalModes.Duel,
  map: chosen.map,
  rules: { hitReplay: chosen.hitReplay === 'on' },
})
