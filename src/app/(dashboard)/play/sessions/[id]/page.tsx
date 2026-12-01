import { cn } from '@/utils/classnames'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import AppLink from '@/components/elements/navigation/AppLink'
import { PlayGameLogo } from '@/composites/play/brand/PlayGameLogo'
import { GROUND_LAYERS } from '@/composites/play/hub/groundLayers'
import { PlayLobbyFeed } from '@/composites/play/hub/lobby/PlayLobbyFeed'
import { PlayLobby } from '@/composites/play/hub/lobby/PlayLobby'
import { PlaySignal } from '@/composites/play/hub/notices/PlaySignal'
import { PlayChatBubble } from '@/composites/play/session/chat/PlayChatBubble'
import { PlaySessionRoom } from '@/composites/play/session/PlaySessionRoom'
import { PLAY_SETUP_DRAWERS } from '@/composites/play/registry'
import { PLAY_SESSION_TABLES } from '@/composites/play/session/sessionTables'
import { PLAY_TOPICS } from '@/declarations/play/progress/topics'
import { inviteCandidates, listMessages, listSpectators, readSession } from '@/core/services/play'
import { requirePermission } from '@/core/wrappers/requireUser'
import { nullIfMissing } from '@/core/lib/errors'
import { ROUTES } from '@/declarations/navigation'
import { PLAY_GAMES, PLAY_HUB_COPY, hudSkinOf, lobbySkinOf, playKeysOf } from '@/declarations/play'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { BAC_SESSION, PLAY_HUB, PLAY_ROOM } from '@/declarations/ui/variants'
import { Permissions } from '@/utils/constants/access/permissions'
import { PLAY_OPEN_STATUSES, PlayStatuses } from '@/utils/constants/games/play'

export const metadata: Metadata = { title: PLAY_HUB_COPY.pageTitle }

interface PlaySessionPageProps {
  params: Promise<{ id: string }>
}

// Heading under the title, by stage
const STAGE_COPY: Record<string, string> = {
  [PlayStatuses.Lobby]: PLAY_HUB_COPY.lobbyWaiting,
  [PlayStatuses.Running]: PLAY_HUB_COPY.lobbyRunning,
}

/**
 * One game: logo and stage, divider, then its table
 * @param {PlaySessionPageProps} props - Game id
 * @return {Promise<JSX.Element>} - Game page
 */

export default async function PlaySessionPage({ params }: PlaySessionPageProps) {
  const { session, access } = await requirePermission(Permissions.PlayAccess)
  const { id } = await params
  // Chat read beside the game, shown only once the game lets the reader in, a breakdown shows the retry page
  const [game, messages] = await Promise.all([
    readSession(id, session.id, access.can(Permissions.PlayManage)).catch(nullIfMissing),
    listMessages(id).catch(() => []),
  ])
  if (!game) notFound()

  const meta = PLAY_GAMES.get(game.game)
  const isLobby = game.status === PlayStatuses.Lobby
  const canInvite = game.me.isSeated && PLAY_OPEN_STATUSES.includes(game.status)
  const candidates = canInvite
    ? await inviteCandidates(
        game.seats.filter((seat) => !seat.hasLeft).map((seat) => seat.accountId),
        session.id
      )
    : []
  const BackIcon = ICONS.playBack
  const title = STAGE_COPY[game.status] ?? PLAY_HUB_COPY.lobbyFinished
  const chat = {
    sessionId: id,
    messages,
    seats: game.seats.map(({ accountId, hasLeft, isHost }) => ({ accountId, hasLeft, isHost })),
    table: {
      gameSlug: meta.slug,
      status: game.status,
      viewerId: session.id,
      isViewerHost: game.me.isHost,
    },
    invite: canInvite ? { candidates, canSeat: isLobby } : null,
  }
  // The lobby feed opens with its creator and the way to configure the table
  const hostSeat = game.seats.find((seat) => seat.isHost)
  const lobbyFeed =
    isLobby && hostSeat ? (
      <PlayLobbyFeed
        host={{
          id: hostSeat.accountId,
          name: hostSeat.name,
          avatarUrl: hostSeat.avatarUrl,
          color: hostSeat.color,
          isHost: true,
          isBot: false,
        }}
        createdAt={new Date(game.createdAt).toISOString()}
        canConfigure={
          game.me.isHost && !game.isConfigured && Boolean(PLAY_SETUP_DRAWERS[game.game])
        }
      />
    ) : undefined

  // Finished single games can be replayed, tournament ones lead to the next game
  const { tournament } = game
  const replay =
    game.status === PlayStatuses.Finished
      ? {
          canReplay: !tournament,
          rematch: tournament ? null : game.rematch,
          tournament: tournament && {
            index: tournament.index,
            gamesCount: tournament.gamesCount,
            nextId: tournament.nextId,
          },
        }
      : null

  // Started game with its own table
  const drawTable = PLAY_SESSION_TABLES[game.game]
  if (!isLobby && game.board !== null && drawTable) {
    const faceOf = ({
      accountId,
      name,
      avatarUrl,
      color,
      isHost,
      botKind,
    }: (typeof game.seats)[number]) => ({
      id: accountId,
      name,
      avatarUrl,
      color,
      isHost,
      isBot: Boolean(botKind),
    })
    const players = game.seats.filter((seat) => !seat.hasLeft).map(faceOf)
    const spectators = listSpectators(
      id,
      players.map((player) => player.id)
    ).map(({ id: accountId, displayName, avatarUrl }) => ({
      id: accountId,
      name: displayName,
      avatarUrl,
    }))
    const table = drawTable({
      sessionId: id,
      board: game.board,
      players,
      seats: game.seats.map(faceOf),
      spectators,
      viewerId: session.id,
      me: game.me,
      canInspect: access.can(Permissions.PlayManage),
    })

    return (
      <div
        className={meta.ground ?? undefined}
        style={playKeysOf(game.game)}
        data-hud-skin={hudSkinOf(game.game, game.board)}
      >
        <PlaySignal topic={PLAY_TOPICS.session(id)} />
        <PlaySessionRoom
          game={game.game}
          gameSlug={meta.slug}
          players={players}
          spectators={spectators}
          me={game.me}
          chat={chat}
          feed={table.feed}
          replay={replay}
          reward={game.reward}
          report={game.report}
        >
          {table.board}
        </PlaySessionRoom>
      </div>
    )
  }

  const lobbySkin = lobbySkinOf(game.game)
  const GroundLayer = lobbySkin && meta.ground ? GROUND_LAYERS[meta.ground] : undefined

  return (
    <div
      className={cn(meta.ground, lobbySkin && 'play-skinned')}
      style={playKeysOf(game.game)}
      data-hud={lobbySkin ? game.game.toLowerCase() : undefined}
    >
      {GroundLayer && <GroundLayer />}
      <PlaySignal topic={PLAY_TOPICS.session(id)} />

      <div className={BAC_SESSION.page}>
        <div className={PLAY_ROOM.main}>
          <header className={PLAY_ROOM.head}>
            <PlayGameLogo game={game.game} className={PLAY_ROOM.logo} />
            {!isLobby && <h1 className={PLAY_HUB.srOnly}>{title}</h1>}
            <AppLink href={ROUTES.playGame(meta.slug)} className={cn(PLAY_ROOM.back, 'lg:hidden')}>
              <BackIcon className={PLAY_HUB.backIcon} aria-hidden="true" />
              {PLAY_HUB_COPY.backToHub}
            </AppLink>
          </header>

          <div className={PLAY_ROOM.center}>
            <PlayLobby
              skin={lobbySkin}
              id={game.id}
              gameSlug={meta.slug}
              status={game.status}
              minPlayers={game.minPlayers}
              maxPlayers={meta.maxPlayers}
              seats={game.seats}
              candidates={candidates}
              viewerId={session.id}
              me={game.me}
              game={game.game}
              isConfigured={game.isConfigured}
              serverTime={game.serverTime}
              visibility={game.visibility}
              joinCode={game.joinCode}
              rules={{
                settings: game.settings,
                tournamentGames: game.tournament?.gamesCount ?? null,
              }}
            />
          </div>
        </div>

        <PlayChatBubble
          chat={{ ...chat, feed: lobbyFeed, initialTab: 'feed' }}
          game={game.game}
          skin={lobbySkin}
          above={
            <AppLink href={ROUTES.playGame(meta.slug)} className={PLAY_ROOM.back}>
              <BackIcon className={PLAY_HUB.backIcon} aria-hidden="true" />
              {PLAY_HUB_COPY.backToHub}
            </AppLink>
          }
        />
      </div>
    </div>
  )
}
