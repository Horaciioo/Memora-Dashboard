import { PlayGames } from '@/utils/constants/games/play'
import type { PlayGameName } from '@/utils/constants/games/play'
import type { PlayVoteStepSpec } from '@/declarations/play/shared/votes'
import {
  BACCALAUREAT_VOTE_STEPS,
  BACCALAUREAT_VOTE_SETTINGS,
} from '@/declarations/play/baccalaureat/launchVote'
import { BOMB_VOTE_STEPS, BOMB_VOTE_SETTINGS } from '@/declarations/play/bomb/launchVote'
import { NAVAL_VOTE_STEPS, NAVAL_VOTE_SETTINGS } from '@/declarations/play/naval/launchVote'
import { LUDO_VOTE_STEPS, LUDO_VOTE_SETTINGS } from '@/declarations/play/ludo/launchVote'
import { ECHO_VOTE_STEPS, ECHO_VOTE_SETTINGS } from '@/declarations/play/echo/launchVote'
import { GLITCH_VOTE_STEPS, GLITCH_VOTE_SETTINGS } from '@/declarations/play/glitch/launchVote'
import { SUSPENS_VOTE_STEPS, SUSPENS_VOTE_SETTINGS } from '@/declarations/play/suspens/launchVote'
import { STOPGO_VOTE_STEPS, STOPGO_VOTE_SETTINGS } from '@/declarations/play/stopgo/launchVote'
import {
  CONCORDAT_VOTE_STEPS,
  CONCORDAT_VOTE_SETTINGS,
} from '@/declarations/play/concordat/launchVote'
import { CROQUIS_VOTE_STEPS, CROQUIS_VOTE_SETTINGS } from '@/declarations/play/croquis/launchVote'
import { JUMBLE_VOTE_STEPS, JUMBLE_VOTE_SETTINGS } from '@/declarations/play/jumble/launchVote'

/**
 * Launch votes of the games without their own, players choose the main rules
 * @type {Partial<Record<PlayGameName, PlayVoteStepSpec[]>>}
 */

export const PLAY_VOTE_STEPS: Partial<Record<PlayGameName, PlayVoteStepSpec[]>> = {
  [PlayGames.Baccalaureat]: BACCALAUREAT_VOTE_STEPS,
  [PlayGames.Bomb]: BOMB_VOTE_STEPS,
  [PlayGames.Naval]: NAVAL_VOTE_STEPS,
  [PlayGames.Ludo]: LUDO_VOTE_STEPS,
  [PlayGames.Echo]: ECHO_VOTE_STEPS,
  [PlayGames.Glitch]: GLITCH_VOTE_STEPS,
  [PlayGames.Suspens]: SUSPENS_VOTE_STEPS,
  [PlayGames.StopGo]: STOPGO_VOTE_STEPS,
  [PlayGames.Concordat]: CONCORDAT_VOTE_STEPS,
  [PlayGames.Croquis]: CROQUIS_VOTE_STEPS,
  [PlayGames.Jumble]: JUMBLE_VOTE_STEPS,
}

/**
 * Raw settings of a finished vote, read by the game's settings reader
 * @type {Partial<Record<PlayGameName, (chosen: Record<string, string>) => Record<string, unknown>>>}
 */

export const PLAY_VOTE_SETTINGS: Partial<
  Record<PlayGameName, (chosen: Record<string, string>, seated: number) => Record<string, unknown>>
> = {
  [PlayGames.Baccalaureat]: BACCALAUREAT_VOTE_SETTINGS,
  [PlayGames.Bomb]: BOMB_VOTE_SETTINGS,
  [PlayGames.Naval]: NAVAL_VOTE_SETTINGS,
  [PlayGames.Ludo]: LUDO_VOTE_SETTINGS,
  [PlayGames.Echo]: ECHO_VOTE_SETTINGS,
  [PlayGames.Glitch]: GLITCH_VOTE_SETTINGS,
  [PlayGames.Croquis]: CROQUIS_VOTE_SETTINGS,
  [PlayGames.Concordat]: CONCORDAT_VOTE_SETTINGS,
  [PlayGames.StopGo]: STOPGO_VOTE_SETTINGS,
  [PlayGames.Suspens]: SUSPENS_VOTE_SETTINGS,
  [PlayGames.Jumble]: JUMBLE_VOTE_SETTINGS,
}
