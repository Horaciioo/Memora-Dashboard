'use client'

import { useState, useSyncExternalStore } from 'react'

import { useInstallState } from '@/core/hooks/pwa/useInstallState'
import { usePushDevice } from '@/core/hooks/pwa/usePushDevice'
import { browserSnapshot } from '@/core/lib/pwa/browserSnapshot'
import { isAppleMobile, isInAppBrowser, readJoinDevice } from '@/core/lib/pwa/platform'
import { JOIN_ANSWERS, JOIN_LINES } from '@/declarations/pwa/join'
import type { JoinStage } from '@/declarations/pwa/join'
import type { JoinDevice } from '@/types/system/installGuide'
import type { InstallRoute, PushSupport } from '@/types/system/pwa'

/**
 * Opening stage of device
 * @param {Object} device - What the browser says
 * @return {JoinStage} - First stage
 */

const startStage = ({
  route,
  isInApp,
  isSignedIn,
  isSubscribed,
  support,
}: {
  route: Exclude<InstallRoute, null>
  isInApp: boolean
  isSignedIn: boolean
  isSubscribed: boolean
  support: PushSupport | null
}): JoinStage => {
  if (route !== 'installed') return 'offer'
  if (!isSignedIn) return 'signIn'
  if (isSubscribed) return 'done'
  if (support === 'denied') return 'denied'

  return support === 'unsupported' ? 'unsupported' : 'notify'
}

/**
 * Where the browser stands
 * @return {string} - Flags joined
 */

const readBrowser = (): string =>
  `${isInAppBrowser() ? 1 : 0}${isAppleMobile() ? 1 : 0}${readJoinDevice() ?? ''}`

/**
 * One past exchange
 * @typedef {Object} JoinExchange
 * @property {JoinStage} stage - What Memora said
 * @property {string} answer - What the member answered
 */

export interface JoinExchange {
  stage: JoinStage
  answer: string
}

/**
 * Install talk between Memora & a member
 * @param {boolean} isSignedIn - Session held
 * @param {string | null} publicKey - Push key
 * @return {Object} - Talk state & gestures
 */

export const useJoinTalk = (isSignedIn: boolean, publicKey: string | null) => {
  const { route, install } = useInstallState()
  const push = usePushDevice(isSignedIn ? publicKey : null)
  const flags = useSyncExternalStore(...browserSnapshot(readBrowser))
  const [history, setHistory] = useState<JoinExchange[]>([])
  const [chosen, setChosen] = useState<JoinStage | null>(null)

  const stage =
    chosen ??
    (route && flags
      ? startStage({
          route,
          isInApp: flags[0] === '1',
          isSignedIn,
          isSubscribed: Boolean(push.endpoint),
          support: push.support,
        })
      : null)

  const move = (answer: string, next: JoinStage) => {
    if (!stage) return
    setHistory((list) => [...list, { stage, answer }])
    setChosen(next)
  }

  // Yes leads to the device steps
  const accept = () => {
    if (!route || route === 'installed') return
    move(JOIN_ANSWERS.yes, flags?.[0] === '1' ? 'inApp' : route)
  }

  const installNow = async () => {
    await install()
  }

  const notify = async () => {
    const device = await push.enable()
    if (device) move(JOIN_ANSWERS.notify, 'done')
    else if (Notification.permission === 'denied') move(JOIN_ANSWERS.notify, 'denied')
  }

  // The browser accepted the install
  const isJustInstalled = stage === 'prompt' && route === 'installed'
  const shown: JoinStage | null = isJustInstalled ? 'open' : stage

  return {
    stage: shown,
    history,
    lines: shown ? JOIN_LINES[shown] : [],
    isApple: flags?.[1] === '1',
    device: (flags?.slice(2) || null) as JoinDevice | null,
    canPush: isSignedIn && push.support === 'available' && Boolean(publicKey),
    isBusy: push.isBusy,
    move,
    accept,
    install: installNow,
    notify,
  }
}
