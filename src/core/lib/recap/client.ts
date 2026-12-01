'use client'

import { apiGet, apiPost } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { useRecapStore } from '@/core/store/recap'
import { RECAP_SETTINGS } from '@/declarations/configurations/settings'
import type { Recap } from '@/types/organisation/recap'
import { DAY_MS } from '@/utils/constants/time'

/**
 * Ask what moved while the member was not looking, told each time they come to the dashboard
 * and something waits. A reload is not a visit. The dev build falls back to the made-up recap
 * when a visit has nothing to tell
 * @param {Object} [visit] - How the member got here
 * @param {boolean} [visit.isArrival] - The page was just loaded, not a return to it
 * @param {boolean} [visit.isReload] - The page was only refreshed
 * @return {Promise<void>} - Settled
 */

export const checkRecap = async ({ isArrival = false, isReload = false } = {}): Promise<void> => {
  const store = useRecapStore.getState()
  const recap = await apiGet<Recap>(API_ROUTES.recap())
  store.offerDemo(recap.demoAvailable)

  if (isReload) {
    await markPresent()

    return
  }

  if (recap.threads.length === 0) {
    if (isArrival && recap.demoAvailable) await openRecap(true)
    else await refreshRecap()
    await markPresent()

    return
  }

  // The deck keeps the window, so the clock can restart without losing it
  store.show(recap)
  deferRecap(recap.since)
  await markPresent()
}

/**
 * Read the window on screen again, what came in since joins it without Memora speaking up
 * @return {Promise<void>} - Settled
 */

export const refreshRecap = async (): Promise<void> => {
  const current = useRecapStore.getState().recap
  if (!current || current.isDemo) return

  const again = await apiGet<Recap>(API_ROUTES.recap({ from: current.since }))
  // Another window opened meanwhile keeps its place
  if (useRecapStore.getState().recap?.since === current.since) {
    useRecapStore.getState().refresh(again)
  }
}

/**
 * Open a recap by hand, the window just seen or the last days, or the made-up one
 * @param {boolean} [demo] - Ask for the made-up recap of the dev build
 * @param {string} [since] - Start of the window, a recap put off picks up from there
 * @return {Promise<void>} - Settled
 */

export const openRecap = async (demo = false, since?: string): Promise<void> => {
  const store = useRecapStore.getState()
  if (store.isLoading) return

  store.setLoading(true)

  try {
    const from =
      since ??
      store.lastSince ??
      new Date(Date.now() - RECAP_SETTINGS.manualWindowDays * DAY_MS).toISOString()
    const recap = await apiGet<Recap>(API_ROUTES.recap({ from, demo }))

    store.show(recap, true)
    if (!demo) deferRecap(recap.since)
  } finally {
    store.setLoading(false)
  }
}

/**
 * Tell the server the member is around
 * @return {Promise<void>} - Settled
 */

export const markPresent = async (): Promise<void> => {
  await apiPost(API_ROUTES.recap(), {})
}

/**
 * Close the sheet, the member has seen it
 * @return {Promise<void>} - Settled
 */

export const dismissRecap = async (): Promise<void> => {
  useRecapStore.getState().hide()
  await markPresent().catch(() => undefined)
}

// Where a recap put off waits, until the member does it from the Home
const PENDING_KEY = 'memora:recap-pending'

/**
 * Event fired on window when the recap put off appears or goes
 * @type {string}
 */

export const PENDING_EVENT = 'memora:recap-pending-changed'

/**
 * Start of the recap the member put off, null when none waits
 * @return {string | null} - ISO start
 */

export const pendingRecap = (): string | null => {
  try {
    return window.localStorage.getItem(PENDING_KEY)
  } catch {
    return null
  }
}

/**
 * Keep a recap for later, it stays on the Home until the member does it
 * @param {string} since - Start of its window
 * @return {void}
 */

export const deferRecap = (since: string): void => {
  try {
    window.localStorage.setItem(PENDING_KEY, since)
    window.dispatchEvent(new Event(PENDING_EVENT))
  } catch {
    // Without storage the recap is simply lost
  }
}

/**
 * Forget the recap put off, the member took it
 * @return {void}
 */

export const clearPendingRecap = (): void => {
  try {
    window.localStorage.removeItem(PENDING_KEY)
    window.dispatchEvent(new Event(PENDING_EVENT))
  } catch {
    // Nothing kept, nothing to forget
  }
}
