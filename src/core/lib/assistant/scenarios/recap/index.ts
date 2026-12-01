import { apiGet } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import {
  answeredEvents,
  eventNext,
  eventRemind,
  eventRoll,
  withoutRollCalls,
} from '@/core/lib/assistant/scenarios/recap/events'
import {
  missedAnswer,
  missedAsk,
  missedHours,
  readMissed,
} from '@/core/lib/assistant/scenarios/recap/missed'
import { menu, settle, settleAnswer, todosOf } from '@/core/lib/assistant/scenarios/recap/settle'
import { chaptersOf } from '@/core/lib/recap/compose'
import { greetingFor } from '@/core/lib/recap/greeting'
import { varied } from '@/core/lib/assistant/language/variants'
import type { RecapChapter } from '@/core/lib/recap/compose'
import { useRecapAgenda } from '@/core/store/recapAgenda'
import { useRecapStore } from '@/core/store/recap'
import { RECAP_SETTINGS } from '@/declarations/configurations/settings'
import {
  RECAP_CHAPTERS,
  RECAP_CHAPTER_GO,
  RECAP_CHAPTER_PREPARING,
} from '@/declarations/recap/chapters'
import type { RecapChapterName } from '@/declarations/recap/chapters'
import { RECAP_TALK_COPY as COPY } from '@/declarations/assistant/scenarios/recapTalk'
import { RECAP_VARIANTS } from '@/declarations/assistant/variants/recap'
import type { Recap } from '@/types/organisation/recap'
import type {
  Scenario,
  ScenarioLine,
  ScenarioMove,
  ScenarioStep,
} from '@/types/organisation/scenario'
import { DAY_MS } from '@/utils/constants/time'
import { fillTemplate } from '@/utils/format/text/strings'

// Window kept by store read again
const loadRecap = async (): Promise<Recap> => {
  const store = useRecapStore.getState()
  if (store.recap?.isDemo) return store.recap

  const from =
    store.lastSince ?? new Date(Date.now() - RECAP_SETTINGS.manualWindowDays * DAY_MS).toISOString()
  const recap = await apiGet<Recap>(API_ROUTES.recap({ from }))
  if (store.recap) store.refresh(recap)
  else store.show(recap, true)

  return recap
}

// One line per chapter
const chapterLine = (chapter: RecapChapter): ScenarioLine => ({
  text: RECAP_CHAPTER_GO[chapter.chapter],
  recap: chapter,
})

// Chapters of the member's recap
const chaptersToTell = async (): Promise<RecapChapter[]> => {
  const recap = await loadRecap()

  return chaptersOf(recap.threads, RECAP_SETTINGS.chapterLines).filter(
    ({ chapter }) => chapter !== 'absences'
  )
}

// Hello then forgotten answers
const open: ScenarioStep = async ({ name, data: context }) => {
  // Bubble sentence opens the talk
  const hello = context.question || greetingFor(name)
  const missed = await readMissed().catch(() => '[]')
  const data: Record<string, string> = missed === '[]' ? {} : { missed, missedIndex: '0' }

  return { say: [hello], data, next: missed === '[]' ? 'overview' : 'missedAsk' }
}

// Asks which subject first
const overview: ScenarioStep = async () => {
  const chapters = await chaptersToTell()
  useRecapAgenda.getState().set(chapters.map(({ chapter }) => chapter))
  if (chapters.length === 0) return { say: [varied('recap.nothing', RECAP_VARIANTS.nothing)] }

  return {
    say: [varied('recap.intro', RECAP_VARIANTS.intro)],
    ask: {
      kind: 'choices',
      choices: chapters.map(({ chapter }) => ({
        value: chapter,
        label: RECAP_CHAPTERS[chapter],
      })),
    },
    next: 'pick',
  }
}

// Subject said aloud told right away
const pick: ScenarioStep = async (context, answer) => ({
  say: [],
  data: { chapter: answer?.value ?? '' },
  next: 'alone',
})

// One subject told alone
const alone: ScenarioStep = async ({ data }) => {
  const chosen = (await chaptersToTell()).find(({ chapter }) => chapter === data.chapter)
  if (!chosen) return { say: [varied('recap.nothing', RECAP_VARIANTS.nothing)] }

  useRecapAgenda.getState().focus(chosen.chapter)
  const events = chosen.chapter === 'events' ? answeredEvents(chosen) : []
  if (events.length > 0) return eventsOpening(chosen, events)

  // Waiting item done in member place
  return {
    topic: RECAP_CHAPTERS[chosen.chapter],
    say: [chapterLine(chosen)],
    data: { todos: todosOf(chosen), todoIndex: '0', kept: '' },
    next: 'settle',
  }
}

// Events with answers get own report
const eventsOpening = (chosen: RecapChapter, events: string[]): ScenarioMove => {
  const rest = withoutRollCalls(chosen)

  return {
    topic: RECAP_CHAPTERS.events,
    say: rest ? [chapterLine(rest)] : [],
    data: {
      events: events.join(','),
      eventIndex: '0',
      todos: todosOf(chosen),
      todoIndex: '0',
      kept: '',
    },
    next: 'eventRoll',
  }
}

/**
 * What the member missed
 * @type {Scenario}
 */

export const RECAP_SCENARIO: Scenario = {
  entries: { recap: 'open', chapter: 'alone' },
  steps: {
    open,
    overview,
    missedAsk,
    missedAnswer,
    missedHours,
    pick,
    alone,
    settle,
    settleAnswer,
    menu,
    eventRoll,
    eventRemind,
    eventNext,
  },
  preparing: (step, data) =>
    step === 'open'
      ? COPY.preparing
      : step === 'alone'
        ? RECAP_CHAPTER_PREPARING[data.chapter as RecapChapterName]
        : null,
}
