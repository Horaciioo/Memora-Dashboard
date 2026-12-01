'use client'

import { useEffect, useRef, useState } from 'react'

import {
  afloatToward,
  marksToward,
  seaShown,
  watchedMatch,
} from '@/composites/play/naval/battle/battleView'
import { callOf } from '@/composites/play/naval/battle/battleCall'
import type { NavalCaptainView } from '@/composites/play/naval/setup/captains'
import { NavalArsenal } from '@/composites/play/naval/battle/NavalArsenal'
import { NavalBracket } from '@/composites/play/naval/NavalBracket'
import { NavalFoes } from '@/composites/play/naval/battle/NavalFoes'
import { NavalHud } from '@/composites/play/naval/NavalHud'
import { NavalResult } from '@/composites/play/naval/NavalResult'
import { NavalStartCountdown } from '@/composites/play/naval/NavalStartCountdown'
import { NavalTargetSea } from '@/composites/play/naval/battle/NavalTargetSea'
import { useNavalAim } from '@/composites/play/naval/battle/useNavalAim'
import { useNavalCues } from '@/composites/play/naval/battle/useNavalCues'
import { useNavalDirector } from '@/composites/play/naval/fx/useNavalDirector'
import { NavalCodes } from '@/core/lib/play/naval/state'
import type { NavalBoardState } from '@/core/lib/play/naval/state'
import { useNavalPlayedStore } from '@/core/store/play/games/navalPlayed'
import { NAVAL_SETTINGS } from '@/declarations/play/naval/settings'
import { NAVAL_BOARD } from '@/declarations/ui/variants/games/naval'
import { NavalModes, NavalPhases, NavalWeapons } from '@/utils/constants/games/naval'

/**
 * Battle screen: foes, the sea aimed at, the arsenal and the viewer's own fleet
 * @param {Object} props - Battle
 * @param {string} props.sessionId - Game
 * @param {NavalBoardState} props.board - Board
 * @param {NavalCaptainView[]} props.captains - Captains
 * @param {number} props.viewer - Seat of the viewer, minus one when watching
 * @return {JSX.Element}
 */

export const NavalBattle = ({
  sessionId,
  board,
  captains,
  viewer,
}: {
  sessionId: string
  board: NavalBoardState
  captains: NavalCaptainView[]
  viewer: number
}) => {
  const playback = useNavalDirector(board, viewer)
  const [pickedMatch, setPickedMatch] = useState<number | null>(null)
  const [pickedFoe, setPickedFoe] = useState<number | null>(null)
  const matchIndex = watchedMatch(board, pickedMatch)
  const match = board.matches[matchIndex]
  const { shown, playing, callout } = playback
  // The chat feed tells what has landed
  const setPlayed = useNavalPlayedStore((state) => state.setPlayed)
  useEffect(
    () => setPlayed(sessionId, matchIndex, shown),
    [setPlayed, sessionId, matchIndex, shown]
  )
  const fighters = match?.fighters ?? []
  const isFighter = viewer >= 0 && fighters.includes(viewer) && !captains[viewer].isOut
  const foes = fighters.filter((seat) => seat !== viewer)
  const marksOf = (seat: number) => marksToward(board, shown, matchIndex, seat)
  const afloatOf = (seat: number) => afloatToward(board, marksOf(seat), matchIndex, seat)
  const isOutShown = (seat: number) =>
    captains[seat].isOut && (afloatOf(seat) === 0 || !playback.isBusy)

  // Sea aimed at
  const alive = foes.filter((seat) => !isOutShown(seat))
  const target =
    pickedFoe !== null && foes.includes(pickedFoe) ? pickedFoe : (alive[0] ?? foes[0] ?? -1)
  const isMyTurn = match?.status === 'LIVE' && match.turn === viewer && isFighter
  const canFire = isMyTurn && !playback.isBusy && target >= 0 && !isOutShown(target)
  const aim = useNavalAim({
    sessionId,
    rev: board.rev,
    size: board.sea.size,
    target: target >= 0 ? captains[target].accountId : null,
    canFire,
    weapon: board.you?.weapon ?? NavalWeapons.Cannon,
    reachScale: board.sea.reachScale,
    resetKey: `${target}:${matchIndex}:${board.rev}`,
  })
  useNavalCues({ isMyTurn: Boolean(isMyTurn) && !playback.isBusy, callout, viewer })

  // Placement may leave the page scrolled
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    root.current?.scrollIntoView({ block: 'start' })
  }, [])

  if (board.phase === NavalPhases.Over && !playback.isBusy) {
    const sunkBy = (seat: number) =>
      board.shots.filter((shot) => shot[2] === seat && shot[6] === NavalCodes.Sunk).length

    return (
      <NavalResult
        board={board}
        captains={captains}
        viewer={viewer}
        match={matchIndex}
        sunkBy={sunkBy}
      />
    )
  }

  const { call, tone } = callOf({ board, match: matchIndex, viewer, captains, playback })
  // Attacked or waiting for the turn: the viewer's own sea, else the sea aimed at
  const isIncoming = playing.some(
    ({ strike }) => strike.match === matchIndex && strike.target === viewer
  )
  // Sea another captain is firing at, followed while it plays
  const struck = playing.find(({ strike }) => strike.match === matchIndex)?.strike.target ?? -1
  const isOwnShown =
    isFighter && match?.status === 'LIVE' && (isIncoming || (!isMyTurn && struck < 0))
  const foeShown = struck >= 0 && struck !== viewer && foes.includes(struck) ? struck : target
  const seatShown = isOwnShown ? viewer : foeShown
  const sea =
    seatShown >= 0
      ? seaShown({
          board,
          playback,
          match: matchIndex,
          seat: seatShown,
          isMine: isOwnShown,
        })
      : null
  const chips = foes.map((seat) => ({
    captain: captains[seat],
    afloat: afloatOf(seat),
    isOut: isOutShown(seat),
    isTurn: match?.turn === seat && match.status === 'LIVE',
    isHit: false,
  }))
  const clock =
    match?.status === 'LIVE'
      ? {
          serverTime: board.serverTime,
          endsAt: match.turnEndsAt,
          totalSeconds: board.settings.turnSeconds + NAVAL_SETTINGS.graceSeconds,
          alertSeconds: NAVAL_SETTINGS.alertSeconds,
        }
      : null

  return (
    <div ref={root} className={NAVAL_BOARD.root}>
      <NavalHud
        sessionId={sessionId}
        board={board}
        captains={captains}
        viewer={viewer}
        call={call}
        tone={tone}
        clock={clock}
        actions={
          isFighter && (
            <NavalArsenal
              weapon={aim.weapon}
              drawKey={String(board.rev)}
              orientation={aim.orientation}
              isMyTurn={Boolean(isMyTurn)}
              canFire={aim.isOpen && Boolean(aim.aim)}
              onTurn={aim.turn}
              onFire={aim.fire}
            />
          )
        }
      />
      {match && (
        <NavalStartCountdown
          startsAt={match.startsAt}
          serverTime={board.serverTime}
          map={board.settings.map}
        />
      )}
      <div className={NAVAL_BOARD.battle}>
        <div className={NAVAL_BOARD.stage}>
          {sea && (
            <NavalTargetSea
              key={isOwnShown ? 'mine' : seatShown}
              isFading={foes.length > 1}
              size={board.sea.size}
              map={board.settings.map}
              target={captains[seatShown]}
              isMine={isOwnShown}
              marks={sea.marks}
              ships={sea.ships}
              playing={sea.playing}
              aim={aim}
              callout={
                callout && callout.strike.match === matchIndex
                  ? { callout, captains, viewer }
                  : null
              }
            />
          )}
        </div>
        <div className={NAVAL_BOARD.rail}>
          {foes.length > 1 && (
            <NavalFoes
              chips={chips}
              total={board.sea.fleet.length}
              selected={isOwnShown ? target : foeShown}
              canPick
              onPick={setPickedFoe}
            />
          )}
          {board.settings.mode === NavalModes.Bracket && (
            <NavalBracket
              board={board}
              captains={captains}
              watched={matchIndex}
              viewer={viewer}
              onWatch={setPickedMatch}
            />
          )}
        </div>
      </div>
    </div>
  )
}
