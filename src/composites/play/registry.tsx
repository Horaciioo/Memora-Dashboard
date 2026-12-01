'use client'

import type { ComponentType } from 'react'
import type { Prisma } from '@prisma/client'

import { BacRulesDrawer } from '@/composites/play/baccalaureat/drawers/BacRulesDrawer'
import { BacSetupDrawer } from '@/composites/play/baccalaureat/drawers/BacSetupDrawer'
import { BombRulesDrawer } from '@/composites/play/bomb/BombRulesDrawer'
import { BombSetupDrawer } from '@/composites/play/bomb/BombSetupDrawer'
import { ConcordatRulesDrawer } from '@/composites/play/concordat/ConcordatRulesDrawer'
import { ConcordatSetupDrawer } from '@/composites/play/concordat/ConcordatSetupDrawer'
import { CroquisRulesDrawer } from '@/composites/play/croquis/CroquisRulesDrawer'
import { CroquisSetupDrawer } from '@/composites/play/croquis/CroquisSetupDrawer'
import { EchoRulesDrawer } from '@/composites/play/echo/EchoRulesDrawer'
import { EchoSetupDrawer } from '@/composites/play/echo/EchoSetupDrawer'
import { StopGoRulesDrawer } from '@/composites/play/stopgo/StopGoRulesDrawer'
import { StopGoSetupDrawer } from '@/composites/play/stopgo/StopGoSetupDrawer'
import { SuspensRulesDrawer } from '@/composites/play/suspens/SuspensRulesDrawer'
import { SuspensSetupDrawer } from '@/composites/play/suspens/SuspensSetupDrawer'
import { GlitchRulesDrawer } from '@/composites/play/glitch/GlitchRulesDrawer'
import { GlitchSetupDrawer } from '@/composites/play/glitch/GlitchSetupDrawer'
import { GolfRulesDrawer } from '@/composites/play/golf/setup/GolfRulesDrawer'
import { GolfSetupDrawer } from '@/composites/play/golf/setup/GolfSetupDrawer'
import { GolfStartVote } from '@/composites/play/golf/vote/GolfStartVote'
import { JumbleRulesDrawer } from '@/composites/play/jumble/JumbleRulesDrawer'
import { JumbleSetupDrawer } from '@/composites/play/jumble/JumbleSetupDrawer'
import { ludoVoteFace } from '@/composites/play/ludo/LudoVoteFace'
import { LudoRulesDrawer } from '@/composites/play/ludo/LudoRulesDrawer'
import { LudoSetupDrawer } from '@/composites/play/ludo/LudoSetupDrawer'
import { NavalRulesDrawer } from '@/composites/play/naval/setup/NavalRulesDrawer'
import { NavalSetupDrawer } from '@/composites/play/naval/setup/NavalSetupDrawer'
import { navalVoteFace } from '@/composites/play/naval/world/navalVoteFace'
import { declaredVote } from '@/composites/play/vote/PlayStartVote'
import { baccalaureatSettingsOf } from '@/core/lib/play/baccalaureat/settings'
import { bombSettingsOf } from '@/core/lib/play/bomb/settings'
import { concordatSettingsOf } from '@/core/lib/play/concordat/settings'
import { croquisSettingsOf } from '@/core/lib/play/croquis/settings'
import { echoSettingsOf } from '@/core/lib/play/echo/settings'
import { stopGoSettingsOf } from '@/core/lib/play/stopgo/settings'
import { suspensSettingsOf } from '@/core/lib/play/suspens/settings'
import { glitchSettingsOf } from '@/core/lib/play/glitch/settings'
import { golfSettingsOf } from '@/core/lib/play/golf/settings'
import { jumbleSettingsOf } from '@/core/lib/play/jumble/settings'
import { ludoSettingsOf } from '@/core/lib/play/ludo/settings'
import { navalSettingsOf } from '@/core/lib/play/naval/settings'
import { PlayGames } from '@/utils/constants/games/play'
import type { PlayGameName } from '@/utils/constants/games/play'

/**
 * Rules of a lobby
 * @typedef {Object} PlayRulesValue
 */

export interface PlayRulesValue {
  settings: Prisma.JsonValue
  // Games in a tournament, null for a single game
  tournamentGames: number | null
}

/**
 * What every setup drawer takes
 * @typedef {Object} PlaySetupProps
 */

export interface PlaySetupProps {
  open: boolean
  isSaving: boolean
  onClose: () => void
  onSubmit: (setup: object) => void
  // Rules being edited, none for a new game
  current?: PlayRulesValue
}

/**
 * What every start vote takes, asked of the host when the game launches
 * @typedef {Object} PlayVoteProps
 */

export interface PlayVoteProps {
  sessionId: string
  settings: Prisma.JsonValue
  // Server ms at the page render
  serverTime: number
  viewerId: string
  hostId: string
  // Players of the table by account
  faces: Record<string, { name: string; avatarUrl: string | null }>
}

/**
 * What every rules drawer takes
 * @typedef {Object} PlayRulesProps
 */

export interface PlayRulesProps extends PlayRulesValue {
  open: boolean
  onClose: () => void
}

/**
 * Setup drawer per game, none opens straight away
 * @type {Partial<Record<PlayGameName, ComponentType<PlaySetupProps>>>}
 */

export const PLAY_SETUP_DRAWERS: Partial<Record<PlayGameName, ComponentType<PlaySetupProps>>> = {
  [PlayGames.Baccalaureat]: BacSetupDrawer,
  [PlayGames.Bomb]: BombSetupDrawer,
  [PlayGames.Golf]: GolfSetupDrawer,
  [PlayGames.Ludo]: LudoSetupDrawer,
  [PlayGames.Naval]: NavalSetupDrawer,
  [PlayGames.Jumble]: JumbleSetupDrawer,
  [PlayGames.Echo]: EchoSetupDrawer,
  [PlayGames.Glitch]: GlitchSetupDrawer,
  [PlayGames.Croquis]: CroquisSetupDrawer,
  [PlayGames.Suspens]: SuspensSetupDrawer,
  [PlayGames.StopGo]: StopGoSetupDrawer,
  [PlayGames.Concordat]: ConcordatSetupDrawer,
}

/**
 * Vote opened when the host launches, none starts straight away
 * @type {Partial<Record<PlayGameName, ComponentType<PlayVoteProps>>>}
 */

export const PLAY_START_VOTES: Partial<Record<PlayGameName, ComponentType<PlayVoteProps>>> = {
  [PlayGames.Golf]: GolfStartVote,
  [PlayGames.Baccalaureat]: declaredVote(PlayGames.Baccalaureat),
  [PlayGames.Bomb]: declaredVote(PlayGames.Bomb),
  [PlayGames.Ludo]: declaredVote(PlayGames.Ludo, ludoVoteFace),
  [PlayGames.Naval]: declaredVote(PlayGames.Naval, navalVoteFace),
  [PlayGames.Echo]: declaredVote(PlayGames.Echo),
  [PlayGames.Glitch]: declaredVote(PlayGames.Glitch),
  [PlayGames.Croquis]: declaredVote(PlayGames.Croquis),
  [PlayGames.Suspens]: declaredVote(PlayGames.Suspens),
  [PlayGames.StopGo]: declaredVote(PlayGames.StopGo),
  [PlayGames.Concordat]: declaredVote(PlayGames.Concordat),
  [PlayGames.Jumble]: declaredVote(PlayGames.Jumble),
}

/**
 * Rules drawer per game
 * @type {Partial<Record<PlayGameName, ComponentType<PlayRulesProps>>>}
 */

export const PLAY_RULES_DRAWERS: Partial<Record<PlayGameName, ComponentType<PlayRulesProps>>> = {
  [PlayGames.Baccalaureat]: ({ settings, ...props }) => (
    <BacRulesDrawer {...props} settings={baccalaureatSettingsOf(settings)} />
  ),
  [PlayGames.Bomb]: ({ open, onClose, settings }) => (
    <BombRulesDrawer open={open} onClose={onClose} settings={bombSettingsOf(settings)} />
  ),
  [PlayGames.Golf]: ({ open, onClose, settings }) => (
    <GolfRulesDrawer open={open} onClose={onClose} settings={golfSettingsOf(settings)} />
  ),
  [PlayGames.Ludo]: ({ open, onClose, settings }) => (
    <LudoRulesDrawer open={open} onClose={onClose} settings={ludoSettingsOf(settings)} />
  ),
  [PlayGames.Concordat]: ({ open, onClose, settings }) => (
    <ConcordatRulesDrawer open={open} onClose={onClose} settings={concordatSettingsOf(settings)} />
  ),
  [PlayGames.StopGo]: ({ open, onClose, settings }) => (
    <StopGoRulesDrawer open={open} onClose={onClose} settings={stopGoSettingsOf(settings)} />
  ),
  [PlayGames.Suspens]: ({ open, onClose, settings }) => (
    <SuspensRulesDrawer open={open} onClose={onClose} settings={suspensSettingsOf(settings)} />
  ),
  [PlayGames.Croquis]: ({ open, onClose, settings }) => (
    <CroquisRulesDrawer open={open} onClose={onClose} settings={croquisSettingsOf(settings)} />
  ),
  [PlayGames.Glitch]: ({ open, onClose, settings }) => (
    <GlitchRulesDrawer open={open} onClose={onClose} settings={glitchSettingsOf(settings)} />
  ),
  [PlayGames.Echo]: ({ open, onClose, settings }) => (
    <EchoRulesDrawer open={open} onClose={onClose} settings={echoSettingsOf(settings)} />
  ),
  [PlayGames.Jumble]: ({ open, onClose, settings }) => (
    <JumbleRulesDrawer open={open} onClose={onClose} settings={jumbleSettingsOf(settings)} />
  ),
  [PlayGames.Naval]: ({ open, onClose, settings }) => (
    <NavalRulesDrawer open={open} onClose={onClose} settings={navalSettingsOf(settings)} />
  ),
}
