'use client'

import { useRef } from 'react'

import { StreamTimers } from '@/composites/modview/stream/StreamTimers'
import { ModWindow, WindowEmpty } from '@/composites/modview/layout/ModWindow'
import { useWindowChrome } from '@/composites/modview/workspace/WindowChrome'
import { useTwitchLatency } from '@/core/hooks/interaction/state/moderation/useTwitchLatency'
import { MODVIEW_COPY } from '@/declarations/modview/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { MODVIEW_STREAM } from '@/declarations/ui/variants'
import type { ModViewState } from '@/types/live/modview'

export interface StreamWindowProps {
  state: ModViewState
  isLit: boolean
  isTitleLit: boolean
}

/**
 * Stream player and the live title under it
 * @param {ModViewState} state - Mod View state
 * @param {boolean} isLit - Window lit by a scene
 * @param {boolean} isTitleLit - Title lit by a scene
 * @return {JSX.Element}
 */

export const StreamWindow = ({ state, isLit, isTitleLit }: StreamWindowProps) => {
  const isTiled = useWindowChrome() !== null
  const ViewerIcon = ICONS.viewer
  const playerRef = useRef<HTMLDivElement>(null)
  const channel = state.embedUrl ? new URL(state.embedUrl).searchParams.get('channel') : null
  const { lag, failed, round, reload } = useTwitchLatency(playerRef, channel)

  return (
    <ModWindow
      title={MODVIEW_COPY.stream}
      isLit={isLit || isTitleLit}
      flush={isTiled}
      actions={
        <StreamTimers
          streamStartedAt={state.streamStartedAt}
          lag={lag}
          onRefresh={state.embedUrl ? reload : undefined}
        />
      }
    >
      <div className={isTiled ? MODVIEW_STREAM.fill : MODVIEW_STREAM.frame}>
        {state.embedUrl ? (
          failed ? (
            <iframe
              key={round}
              src={state.embedUrl}
              title={MODVIEW_COPY.stream}
              className={MODVIEW_STREAM.embed}
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          ) : (
            <div ref={playerRef} className={MODVIEW_STREAM.embed} />
          )
        ) : (
          <WindowEmpty
            icon="streamOff"
            title={`${state.channel.name} ${MODVIEW_COPY.disconnected}`}
            body={MODVIEW_COPY.noEmbed}
          />
        )}
      </div>
      <div className={MODVIEW_STREAM.title} data-lit={isTitleLit || undefined}>
        {state.channel.categoryArt ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={state.channel.categoryArt} alt="" className={MODVIEW_STREAM.art} />
        ) : (
          <span className={MODVIEW_STREAM.art} aria-hidden="true" />
        )}
        <div className={MODVIEW_STREAM.titleBody}>
          <p className={MODVIEW_STREAM.titleText}>{state.title}</p>
          {state.channel.category && (
            <p className={MODVIEW_STREAM.category}>{state.channel.category}</p>
          )}
          {(state.channel.tags?.length ?? 0) > 0 && (
            <ul className={MODVIEW_STREAM.tags} aria-label={MODVIEW_COPY.tags}>
              {state.channel.tags?.map((tag) => (
                <li key={tag} className={MODVIEW_STREAM.tag}>
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
        {typeof state.viewers === 'number' && (
          <p className={MODVIEW_STREAM.viewers} title={MODVIEW_COPY.viewers}>
            <ViewerIcon className={MODVIEW_STREAM.viewersIcon} aria-hidden="true" />
            <span>{state.viewers.toLocaleString('fr-FR')}</span>
            <span className="sr-only">{MODVIEW_COPY.viewers}</span>
          </p>
        )}
      </div>
    </ModWindow>
  )
}
