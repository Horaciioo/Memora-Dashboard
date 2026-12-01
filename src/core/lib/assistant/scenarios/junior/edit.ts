import { apiPatch } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { failure } from '@/core/lib/assistant/scenarios/failure'
import { optionsOf, readDossier } from '@/core/lib/assistant/scenarios/junior/data'
import { JUNIOR_SCENARIO_COPY as COPY } from '@/declarations/assistant/scenarios/junior'
import { ASSISTANT_SETTINGS } from '@/declarations/assistant/settings'
import type { ScenarioChoice, ScenarioStep } from '@/types/organisation/scenario'
import { fillTemplate, foldText } from '@/utils/format/text/strings'

// What referent or responsable may change
const PROPS = [
  { key: 'referentId', label: COPY.referentId, isClearable: true },
  { key: 'dispositifId', label: COPY.dispositifId, isClearable: false },
]

/**
 * Junior properties with value
 * @param {ScenarioContext} context - Member & data
 * @return {Promise<ScenarioMove>} - Tick list
 */

export const editStart: ScenarioStep = async (context) => {
  const dossier = await readDossier(context.data.juniorId)
  const choices: ScenarioChoice[] = PROPS.map((prop) => ({
    value: prop.key,
    label: prop.label,
    hint:
      optionsOf(dossier, prop.key).find(
        (option) => option.value === dossier.junior.values[prop.key]
      )?.label ?? COPY.empty,
  }))

  return { say: [COPY.editWhich], ask: { kind: 'multi', choices }, next: 'editProps' }
}

export const editProps: ScenarioStep = async (context, answer) => ({
  say: [COPY.editGo],
  next: 'nextProp',
  data: { queue: answer?.value ?? '' },
})

/**
 * Next property of the queue
 * @param {ScenarioContext} context - Member & data
 * @return {Promise<ScenarioMove>} - Its question
 */

export const nextProp: ScenarioStep = async (context) => {
  const [prop, ...rest] = (context.data.queue ?? '').split(',').filter(Boolean)
  if (!prop) return { say: [], next: 'hubAgain' }

  return { say: [], next: 'askProp', data: { prop, queue: rest.join(',') } }
}

/**
 * Ask property among form options
 * @param {ScenarioContext} context - Member & data
 * @return {Promise<ScenarioMove>} - Choices or search
 */

export const askProp: ScenarioStep = async (context) => {
  const prop = PROPS.find((entry) => entry.key === context.data.prop)!
  const options = optionsOf(await readDossier(context.data.juniorId), prop.key)
  const line = fillTemplate(COPY.pickAsk, { field: prop.label.toLowerCase() })

  if (options.length > ASSISTANT_SETTINGS.maxChoices) {
    return { say: [line], ask: { kind: 'search' }, next: 'propFind' }
  }

  const choices: ScenarioChoice[] = [
    ...options.map((option) => ({ value: option.value, label: option.label })),
    ...(prop.isClearable ? [{ value: '', label: COPY.pickNone }] : []),
  ]

  return { say: [line], ask: { kind: 'choices', choices }, next: 'propPick' }
}

export const propFind: ScenarioStep = async (context, answer) => {
  const text = foldText(answer?.value ?? '').trim()
  const hits = optionsOf(await readDossier(context.data.juniorId), context.data.prop).filter(
    (option) => foldText(option.label).includes(text)
  )

  if (hits.length === 0 || hits.length > ASSISTANT_SETTINGS.maxChoices) {
    return {
      say: [
        hits.length === 0
          ? fillTemplate(COPY.pickEmpty, { text: answer?.value ?? '' })
          : COPY.pickTooMany,
      ],
      ask: { kind: 'search' },
      next: 'propFind',
    }
  }

  return {
    say: [],
    ask: { kind: 'choices', choices: hits.map((hit) => ({ value: hit.value, label: hit.label })) },
    next: 'propPick',
  }
}

/**
 * Write the change
 * @param {ScenarioContext} context - Member & data
 * @param {ScenarioAnswer | null} answer - Option picked
 * @return {Promise<ScenarioMove>} - Done
 */

export const propPick: ScenarioStep = async (context, answer) => {
  const { junior } = await readDossier(context.data.juniorId)

  try {
    await apiPatch(API_ROUTES.junior(junior.id), {
      ...junior.values,
      [context.data.prop]: answer?.value || null,
    })
  } catch (error) {
    return { ...failure(error), next: 'nextProp' }
  }

  return { say: [COPY.noted], next: 'nextProp' }
}
