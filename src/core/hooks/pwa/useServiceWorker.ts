'use client'

import { useEffect } from 'react'

import { usePwaStore } from '@/core/store/pwa'
import { APP_VERSION } from '@/declarations/app'
import { APPLICATION_SETTINGS } from '@/declarations/configurations/settings'
import { ROUTES } from '@/declarations/navigation'
import { WORKER_FILE, WORKER_MESSAGES, WORKER_PARAMS } from '@/declarations/pwa/worker'

// Hashed chunks in production only
const IS_CACHING = process.env.NODE_ENV === 'production'

// This tab asked for new version
let isRequested = false

// Where last automatic swap noted
const AUTO_KEY = 'memora:auto-update'
const AUTO_GAP_MS = 30_000

/**
 * Whether reload lets new version in
 * @return {boolean} - Allowed
 */

const claimAutoUpdate = (): boolean => {
  try {
    const last = Number(window.sessionStorage.getItem(AUTO_KEY) ?? 0)
    if (Date.now() - last < AUTO_GAP_MS) return false
    window.sessionStorage.setItem(AUTO_KEY, String(Date.now()))
  } catch {
    return false
  }

  return true
}

/**
 * Worker address carrying its settings
 * @return {string} - Script address
 */

const workerUrl = (): string => {
  const query = new URLSearchParams({
    [WORKER_PARAMS.version]: APP_VERSION,
    [WORKER_PARAMS.offline]: ROUTES.offline,
    [WORKER_PARAMS.caching]: IS_CACHING ? '1' : '0',
  })

  return `${WORKER_FILE.script}?${query}`
}

/**
 * Follow worker until page lets in
 * @param {ServiceWorkerRegistration} registration - Registration
 * @return {void}
 */

const watchWaiting = (registration: ServiceWorkerRegistration): void => {
  const { setWaiting } = usePwaStore.getState()
  // Reload keeps old worker in charge
  const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  const isReload = navigation?.type === 'reload'

  // Only an update waits
  const flag = () => {
    if (registration.waiting && navigator.serviceWorker.controller) {
      setWaiting(registration.waiting)
      if (isReload && performance.now() < AUTO_GAP_MS && claimAutoUpdate()) applyUpdate()
    }
    // Newer deploy replaced offered one
    else if (usePwaStore.getState().waiting?.state === 'redundant') setWaiting(null)
  }

  flag()
  registration.addEventListener('updatefound', () => {
    registration.installing?.addEventListener('statechange', flag)
  })
}

/**
 * Let the new version in
 * @return {void}
 */

export const applyUpdate = (): void => {
  const { waiting } = usePwaStore.getState()

  // Another tab already let it in
  if (!waiting || waiting.state === 'activated' || waiting.state === 'redundant') {
    return window.location.reload()
  }

  isRequested = true
  waiting.postMessage(WORKER_MESSAGES.skipWaiting)
}

/**
 * Register the service worker
 * @return {void}
 */

export const useServiceWorker = (): void => {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return

    let lastCheck = Date.now()

    // Reload once asked version leads
    const swap = () => {
      if (isRequested) window.location.reload()
    }

    // Back in front
    const check = () => {
      const { registration } = usePwaStore.getState()
      if (document.visibilityState !== 'visible' || !registration) return
      if (Date.now() - lastCheck < APPLICATION_SETTINGS.updateCheckMs) return

      lastCheck = Date.now()
      void registration.update().catch(() => undefined)
    }

    void navigator.serviceWorker
      .register(workerUrl(), { scope: WORKER_FILE.scope, updateViaCache: 'none' })
      .then((registration) => {
        usePwaStore.getState().setRegistration(registration)
        watchWaiting(registration)
      })
      .catch(() => undefined)

    navigator.serviceWorker.addEventListener('controllerchange', swap)
    document.addEventListener('visibilitychange', check)

    return () => {
      navigator.serviceWorker.removeEventListener('controllerchange', swap)
      document.removeEventListener('visibilitychange', check)
    }
  }, [])
}
