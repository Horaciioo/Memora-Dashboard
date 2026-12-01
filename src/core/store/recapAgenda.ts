'use client'

import { create } from 'zustand'

import type { RecapChapterName } from '@/declarations/recap/chapters'

/**
 * Subject of a talk, a recap chapter or the place of a thing in a walk
 * @type {string}
 */

export type AgendaSubject = RecapChapterName | `${number}`

/**
 * Subjects Memora covers one at a time, drawn beside the chat
 * @typedef {Object} RecapAgendaStore
 * @property {AgendaSubject[]} chapters - Subjects to cover
 * @property {AgendaSubject[]} done - Subjects finished, struck through
 * @property {AgendaSubject | null} current - Subject being talked about
 * @property {boolean} isPoint - Told in order, the subjects are not clickable
 * @property {string | null} heading - Title of a walk, none for the recap
 * @property {Record<string, string>} labels - Names of the walked things
 */

interface RecapAgendaStore {
  chapters: AgendaSubject[]
  done: AgendaSubject[]
  current: AgendaSubject | null
  isPoint: boolean
  heading: string | null
  labels: Record<string, string>
  set: (chapters: RecapChapterName[], isPoint?: boolean) => void
  walk: (heading: string, labels: string[]) => void
  focus: (chapter: AgendaSubject | null) => void
  finish: (chapter: AgendaSubject) => void
  clear: () => void
}

const EMPTY = {
  chapters: [],
  done: [],
  current: null,
  isPoint: false,
  heading: null,
  labels: {},
}

export const useRecapAgenda = create<RecapAgendaStore>((set) => ({
  ...EMPTY,
  set: (chapters, isPoint = false) => set({ ...EMPTY, chapters, isPoint }),
  // Things taken in order, each one named by its place
  walk: (heading, labels) =>
    set({
      ...EMPTY,
      heading,
      isPoint: true,
      chapters: labels.map((_, place) => `${place}` as AgendaSubject),
      labels: Object.fromEntries(labels.map((label, place) => [`${place}`, label])),
    }),
  focus: (current) => set({ current }),
  finish: (chapter) =>
    set((state) => ({
      done: state.done.includes(chapter) ? state.done : [...state.done, chapter],
      current: state.current === chapter ? null : state.current,
    })),
  clear: () => set(EMPTY),
}))
