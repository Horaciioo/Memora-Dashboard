'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

import { PlayAdminRoom } from '@/composites/play/admin/PlayAdminRoom'
import { PlayCardHost } from '@/composites/play/card/PlayCardHost'
import { PlayFriendsPanel } from '@/composites/play/friends/PlayFriendsPanel'
import { PlayDeskBar } from '@/composites/play/topbar/PlayDeskBar'
import { PlayOnly } from '@/composites/play/shared/PlayOnly'
import { PlayBusyToast } from '@/composites/play/loading/PlayBusyToast'

import type { PlayDockProps } from '@/composites/play/dock/PlayDock'

import { PlayRoomBanner } from '@/composites/play/brand/PlayRoomBanner'
import { PlaySignal } from '@/composites/play/hub/notices/PlaySignal'
import { PlayLevelNotice } from '@/composites/play/hub/notices/PlayLevelNotice'
import { PlayTrophyNotice } from '@/composites/play/hub/notices/PlayTrophyNotice'
import { PlayReward } from '@/composites/play/hub/notices/PlayReward'
import { PlayOnlineProvider } from '@/composites/play/mobile/PlayOnline'
import { PlaySlide } from '@/composites/play/mobile/game/PlaySlide'
import { PlayTabBar } from '@/composites/play/mobile/navigation/PlayTabBar'
import { PlayTopBar } from '@/composites/play/mobile/navigation/PlayTopBar'
import { PlayInviteHost } from '@/composites/play/invites/PlayInviteHost'
import type { LevelNotice, TrophyNotice } from '@/core/services/play'
import type { PlayFriendsState } from '@/types/games/play/friends'
import type { PlayLobbyCard } from '@/types/games/play/lobby'
import { usePlayMotionStore } from '@/core/store/play/playMotion'
import { PlayCelebration } from '@/composites/play/celebration/PlayCelebration'
import { usePlayReward } from '@/core/hooks/data/play/progress/usePlayReward'
import { useBareShell } from '@/core/hooks/interaction/layout/useBareShell'
import { PLAY_TOPICS } from '@/declarations/play/progress/topics'
import { ROUTES } from '@/declarations/navigation'
import { PLAY_SHELL } from '@/declarations/ui/variants'

/**
 * Memora Play room, top bar
 * @param {Object} props - Room
 * @param {ReactNode} props.children - Play page
 * @param {PlayDockProps} props.dock - Bottom dock data
 * @param {TrophyNotice | null} props.trophyNotice - Trophy back payment to read
 * @param {LevelNotice | null} props.levelNotice - Level ladder change to read
 * @param {PlayFriendsState} props.friends - Friends and requests
 * @param {PlayLobbyCard[]} props.tables - Open and running tables
 * @return {JSX.Element}
 */

export const PlayShell = ({
  children,
  dock,
  trophyNotice,
  levelNotice,
  friends,
  tables,
}: {
  children: ReactNode
  dock: PlayDockProps
  trophyNotice: TrophyNotice | null
  levelNotice: LevelNotice | null
  friends: PlayFriendsState
  tables: PlayLobbyCard[]
}) => {
  useBareShell(true)
  const reward = usePlayReward(dock.profile)
  const path = usePathname()
  const isHub = path === ROUTES.play
  // The administration is a room of its own, sidebar instead of the bar
  const isAdmin = path.startsWith(ROUTES.playAdmin)
  const isLight = usePlayMotionStore((state) => state.isLight)

  return (
    <PlayOnlineProvider sessionId={dock.presence?.sessionId ?? null}>
      <div className={PLAY_SHELL.room} data-light={isLight || undefined}>
        <div className={PLAY_SHELL.floor} aria-hidden="true" />
        {isAdmin ? (
          <PlayAdminRoom>{children}</PlayAdminRoom>
        ) : (
          <>
            <PlayRoomBanner />
            <PlayOnly on="phone">
              <PlayTopBar
                friends={friends}
                tables={tables}
                presence={dock.presence}
                isLocked={Boolean(dock.profile.ban)}
              />
            </PlayOnly>
            <PlayOnly on="desk">
              <PlayDeskBar
                invites={dock.invites}
                presence={dock.presence}
                groupCalls={dock.groupCalls}
              />
            </PlayOnly>
            <div className={PLAY_SHELL.body}>
              <div className={PLAY_SHELL.content}>
                {isHub ? (
                  <div className={PLAY_SHELL.withAside}>
                    <PlaySlide>{children}</PlaySlide>
                  </div>
                ) : (
                  <PlaySlide>{children}</PlaySlide>
                )}
              </div>
              <PlayOnly on="desk">
                <PlayFriendsPanel
                  state={friends}
                  tables={tables}
                  presence={dock.presence}
                  isLocked={Boolean(dock.profile.ban)}
                />
              </PlayOnly>
            </div>
          </>
        )}
        <PlaySignal topic={PLAY_TOPICS.notices} />
        <PlaySignal topic={PLAY_TOPICS.groups} />
        {!isAdmin && (
          <PlayOnly on="phone">
            <PlayTabBar
              invites={dock.invites}
              presence={dock.presence}
              groupCalls={dock.groupCalls}
            />
          </PlayOnly>
        )}
        <PlayReward reward={reward} />
        <PlayCelebration />
        <PlayCardHost />
        <PlayTrophyNotice notice={trophyNotice} />
        <PlayLevelNotice notice={levelNotice} />
        <PlayInviteHost isPlay />
        <PlayBusyToast />
      </div>
    </PlayOnlineProvider>
  )
}
