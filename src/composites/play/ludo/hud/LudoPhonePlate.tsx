import type { CSSProperties, ReactNode } from 'react'

import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { LudoChaosGlyph } from '@/composites/play/ludo/chaos/LudoChaosGlyph'
import { LudoJokerChip } from '@/composites/play/ludo/chaos/LudoJokerChip'
import { LudoPawn } from '@/composites/play/ludo/board/LudoPawn'
import type { LudoPlateProps } from '@/composites/play/ludo/hud/LudoPlate'
import { LUDO_BOARD_COPY, LUDO_CHAOS_COPY, ludoPlaceLabel } from '@/declarations/play/ludo/copy'
import { LUDO_CHAOS_PIECES, LUDO_PHONE, LUDO_PLATE } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface LudoPhonePlateProps extends LudoPlateProps {
  // No socket for a while
  isAway: boolean
  // Mirrored against the right edge
  isRight: boolean
  // Name under the portrait
  isBottom: boolean
  die: ReactNode
}

/**
 * Phone player: pawns home on the outer side, bare portrait, then the die on their turn
 * @param {LudoPhonePlateProps} props - Player
 * @return {JSX.Element}
 */

export const LudoPhonePlate = ({
  face,
  colour,
  turn,
  home,
  joker,
  effects,
  isStalled,
  isAway,
  isRight,
  isBottom,
  die,
}: LudoPhonePlateProps) => {
  const { accountId, name, avatarUrl, hasLeft, place } = face

  return (
    <div
      className={cn(LUDO_PHONE.side, isRight && LUDO_PHONE.sideRight)}
      style={{ '--pawn-tone': `var(--play-ludo-${colour})` } as CSSProperties}
    >
      <div
        className={cn(
          LUDO_PHONE.player,
          isBottom && LUDO_PHONE.playerBottom,
          isRight && LUDO_PHONE.playerRight,
          hasLeft && LUDO_PHONE.off,
          isStalled && LUDO_CHAOS_PIECES.plateStalled
        )}
      >
        <span className={LUDO_PHONE.name}>
          <span
            className={cn(LUDO_PHONE.dot, (isAway || hasLeft) && LUDO_PHONE.dotAway)}
            aria-hidden="true"
          />
          <span className={LUDO_PHONE.nameText}>{name}</span>
        </span>
        <span className={cn(LUDO_PHONE.body, isRight && LUDO_PHONE.bodyRight)}>
          <span className={LUDO_PHONE.token} title={LUDO_BOARD_COPY.homeCount}>
            <LudoPawn colour={colour} className={LUDO_PHONE.tokenPawn} />
            <span className={cn(LUDO_PHONE.tokenCount, isRight && LUDO_PHONE.tokenCountRight)}>
              {home}
            </span>
          </span>
          <span
            data-play-card={accountId}
            className={cn(
              LUDO_PHONE.ring,
              turn && LUDO_PHONE.ringTurn,
              turn?.isAlert && LUDO_PLATE.ringAlert
            )}
            style={{ '--left': turn?.clock ?? 0 } as CSSProperties}
          >
            <Avatar name={name} src={avatarUrl} size="md" className={LUDO_PHONE.face} />
          </span>
        </span>
        {(joker !== null || effects.length > 0 || place) && (
          <span className={LUDO_PHONE.chips}>
            {joker !== null && <LudoJokerChip count={joker} />}
            {effects.map((effect) => (
              <span
                key={effect}
                className={LUDO_CHAOS_PIECES.effectChip}
                title={LUDO_CHAOS_COPY[effect].name}
              >
                <LudoChaosGlyph name={effect} />
              </span>
            ))}
            {place && <span className={LUDO_PHONE.place}>{ludoPlaceLabel(place)}</span>}
          </span>
        )}
      </div>
      {die && (
        <span className={cn(LUDO_PHONE.die, isBottom ? 'self-start pt-1' : 'self-end pb-1')}>
          {die}
        </span>
      )}
    </div>
  )
}
