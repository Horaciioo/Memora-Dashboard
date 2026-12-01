'use client'

import { create } from 'zustand'

import { pickHello } from '@/core/lib/assistant/talk/hello'
import { ASSISTANT_GREETINGS } from '@/declarations/assistant/copy'
import type { AssistantHello } from '@/declarations/assistant/copy'
import { ASSISTANT_SETTINGS } from '@/declarations/assistant/settings'
import { instantToWall } from '@/utils/format/time/zone'
import type { AssistantElement } from '@/types/assistant'
import type { ScenarioId } from '@/types/organisation/scenario'
import type { AssistantOffer } from '@/declarations/assistant/offers'
import { SECOND_MS } from '@/utils/constants/time'

/**
 * Creation offered by the open page
 * @typedef {Object} DockAction
 * @property {string} label - Creation label
 * @property {AssistantOffer} offer - Lines dropped
 * @property {() => void} run - Opens the form
 * @property {Record<string, string>} attributes - Beacons on the button
 */

export interface DockAction {
  label: string
  offer: AssistantOffer
  run: () => void
  attributes: Record<string, string>
}

/**
 * Memora button state
 * @typedef {Object} AssistantDockStore
 * @property {DockAction | null} action - Page creation
 * @property {string | null} greeting - Opening line
 * @property {AssistantHello | null} hello - Welcome line
 * @property {string | null} welcome - Line the button says on landing
 * @property {Handoff | null} handoff - Creation asked from another page
 */

/**
 * Talk Memora opens on open page
 * @typedef {Object} DockFocus
 * @property {ScenarioId} scenario - Guided talk
 * @property {string} entry - Way in
 * @property {Record<string, string>} data - What the page already knows
 * @property {AssistantElement} [element] - Record the page is about
 */

export interface DockFocus {
  scenario: ScenarioId
  entry: string
  data: Record<string, string>
  element?: AssistantElement
}

interface Handoff {
  offer: AssistantOffer
  at: number
}

interface AssistantDockStore {
  action: DockAction | null
  focus: DockFocus | null
  greeting: string | null
  hello: AssistantHello | null
  welcome: string | null
  handoff: Handoff | null
  pending: string | null
  carried: DockFocus | null
  say: (welcome: string | null) => void
  focusOn: (focus: DockFocus) => void
  focusOff: (focus: DockFocus) => void
  place: (action: DockAction) => void
  clear: (action: DockAction) => void
  open: () => void
  close: () => void
  toggle: () => void
  handOff: (offer: AssistantOffer) => void
  alert: (data: Record<string, string>) => void
  talk: (focus: DockFocus) => void
  ask: (text: string) => void
  takePending: () => void
  carry: (focus: DockFocus) => void
  takeCarried: () => DockFocus | null
  takeHandoff: (offer: AssistantOffer) => boolean
}

type Setter = (
  partial:
    Partial<AssistantDockStore> | ((state: AssistantDockStore) => Partial<AssistantDockStore>)
) => void

// A new line each time
const pickGreeting = () =>
  ASSISTANT_GREETINGS[Math.floor(Math.random() * ASSISTANT_GREETINGS.length)]

// Hour of the opening
const hourNow = () => Number(instantToWall(new Date()).slice(11, 13))

/**
 * Talk Memora opens when urgent
 * @type {ScenarioId}
 */

export const URGENT_SCENARIO: ScenarioId = 'identity'

// Focus left after urgent talk
const leaveAlert = (focus: DockFocus | null): DockFocus | null =>
  focus?.scenario === URGENT_SCENARIO ||
  focus?.scenario === 'todo' ||
  (focus?.scenario === 'live' && focus.entry !== 'offer')
    ? null
    : focus

const pickOpening = () => ({ greeting: pickGreeting(), hello: pickHello(hourNow()) })

// Chat closed
const closeChat = (set: Setter) =>
  set((state) => ({ greeting: null, hello: null, focus: leaveAlert(state.focus) }))

export const useAssistantDock = create<AssistantDockStore>()((set, get) => ({
  action: null,
  focus: null,
  greeting: null,
  hello: null,
  welcome: null,
  handoff: null,
  pending: null,
  carried: null,
  say: (welcome) => set({ welcome }),
  focusOn: (focus) => set({ focus }),
  // Only the page that placed it
  focusOff: (focus) => set((state) => (state.focus === focus ? { focus: null } : state)),
  place: (action) => set({ action }),
  // Only the page that placed it
  clear: (action) => set((state) => (state.action === action ? { action: null } : state)),
  open: () => set((state) => (state.greeting ? state : pickOpening())),
  // Urgent talk ends with chat
  close: () => closeChat(set),
  toggle: () => (get().greeting ? closeChat(set) : set(pickOpening())),
  alert: (data) =>
    set({ focus: { scenario: URGENT_SCENARIO, entry: 'alert', data }, ...pickOpening() }),
  // Memora opens her own talk
  talk: (focus) => set({ focus, ...pickOpening() }),
  // Page composer hands words to chat
  ask: (text) => set((state) => ({ pending: text, ...(state.greeting ? {} : pickOpening()) })),
  takePending: () => set({ pending: null }),
  // Bubble hands talk to Memora Intelligence
  carry: (carried) => set({ carried }),
  takeCarried: () => {
    const { carried } = get()
    if (carried) set({ carried: null })

    return carried
  },
  handOff: (offer) => set({ handoff: { offer, at: Date.now() }, greeting: null, hello: null }),
  // Only fresh
  takeHandoff: (offer) => {
    const { handoff } = get()
    if (handoff?.offer !== offer) return false

    set({ handoff: null })

    return Date.now() - handoff.at < ASSISTANT_SETTINGS.handoffSeconds * SECOND_MS
  },
}))
