import 'server-only'

import { resolveReference } from '@/core/lib/assistant/talk/context'
import { lookupName } from '@/core/lib/assistant/language/matching'
import { goTo, openListPage } from '@/core/services/assistant/actions/navigation'
import { askChoice, fill, missing } from '@/core/services/assistant/reply'
import type { Resolver, ResolverContext } from '@/core/services/assistant/reply'
import { search } from '@/core/services/search/SearchService'
import { ASSISTANT_COPY } from '@/declarations/assistant/copy'
import { ASSISTANT_SETTINGS } from '@/declarations/assistant/settings'
import type { AssistantIntentName } from '@/declarations/assistant/domains'
import { ROUTES } from '@/declarations/navigation'
import type { SearchGroup } from '@/declarations/ui/copy/navigation/search'
import type { AssistantEntityKind, AssistantProposal } from '@/types/assistant'
import type { SearchHit } from '@/types/content/search'

/**
 * Searchable family
 * @typedef {Object} RecordFamily
 * @property {AssistantEntityKind} kind - Resource kind
 * @property {SearchGroup} group - Search group
 * @property {string} list - List page
 * @property {(id: string) => string} detail - Detail page
 */

export interface RecordFamily {
  kind: AssistantEntityKind
  group: SearchGroup
  list: string
  detail: (id: string) => string
}

// Searchable families per kind
export const FAMILIES: Partial<Record<AssistantEntityKind, RecordFamily>> = {
  member: { kind: 'member', group: 'members', list: ROUTES.members, detail: ROUTES.member },
  task: { kind: 'task', group: 'tasks', list: ROUTES.tasks, detail: ROUTES.task },
  meeting: { kind: 'meeting', group: 'meetings', list: ROUTES.meetings, detail: ROUTES.meeting },
  page: { kind: 'page', group: 'pages', list: ROUTES.pages, detail: ROUTES.page },
  project: {
    kind: 'project',
    group: 'projects',
    list: ROUTES.projects,
    detail: ROUTES.project,
  },
}

// Family each opening intent looks in
const INTENT_KINDS: Partial<Record<AssistantIntentName, AssistantEntityKind>> = {
  findMember: 'member',
  openTask: 'task',
  openProject: 'project',
  openMeeting: 'meeting',
  openPage: 'page',
}

// Shortest stem tried
const STEM_LENGTH = 3

/**
 * Hits of one family
 * @param {string} term - Typed name
 * @param {RecordFamily} family - Searched family
 * @param {ResolverContext} context - Resolver context
 * @return {Promise<SearchHit[]>} - Allowed hits
 */

const hitsOf = async (
  term: string,
  family: RecordFamily,
  { session }: ResolverContext
): Promise<SearchHit[]> => {
  const sections = await search(term, session)

  return sections.find((section) => section.group === family.group)?.hits ?? []
}

/**
 * Find hits, typos included
 * @param {string} name - Typed name
 * @param {RecordFamily} family - Searched family
 * @param {ResolverContext} context - Resolver context
 * @return {Promise<SearchHit[]>} - Candidates
 */

const findCandidates = async (
  name: string,
  family: RecordFamily,
  context: ResolverContext
): Promise<SearchHit[]> => {
  const direct = await hitsOf(name, family, context)
  if (direct.length > 0) return direct

  // A typo still shares its stem
  const stem = name.split(/\s+/).sort((left, right) => right.length - left.length)[0]
  if (!stem || stem.length <= STEM_LENGTH) return []

  return hitsOf(stem.slice(0, STEM_LENGTH), family, context)
}

/**
 * Open a hit
 * @param {AssistantIntentName} intent - Recognised intent
 * @param {RecordFamily} family - Searched family
 * @param {SearchHit} hit - Chosen hit
 * @return {AssistantProposal} - Navigation
 */

const openHit = (
  intent: AssistantIntentName,
  family: RecordFamily,
  hit: SearchHit
): AssistantProposal =>
  goTo({
    intent,
    href: hit.href,
    reply: fill(ASSISTANT_COPY.openRecord, { name: hit.label }),
    memory: { [family.kind]: { id: hit.id, label: hit.label } },
  })

/**
 * Pick the record a name points at, or ask which
 * @param {ResolverContext} context - Resolver context
 * @param {AssistantIntentName} intent - Recognised intent
 * @param {RecordFamily} family - Searched family
 * @return {Promise<{ hit: SearchHit } | { proposal: AssistantProposal }>} - Hit or question
 */

export const pickRecord = async (
  context: ResolverContext,
  intent: AssistantIntentName,
  family: RecordFamily
): Promise<{ hit: SearchHit } | { proposal: AssistantProposal }> => {
  const { parsed, request } = context
  const hits = await findCandidates(parsed.subject, family, context)
  const picked = hits.find((hit) => hit.id === request.filled[family.kind])
  if (picked) return { hit: picked }

  const found = lookupName(
    parsed.subject,
    hits.map((hit) => ({ ...hit, value: hit.id })),
    ASSISTANT_SETTINGS.maxChoices
  )
  if (found.kind === 'none') return { proposal: missing(intent, parsed.subject) }
  if (found.kind === 'one') return { hit: found.match }

  return {
    proposal: askChoice({
      intent,
      slotKey: family.kind,
      reply: fill(ASSISTANT_COPY.pickOne, { name: parsed.subject }),
      choices: found.matches.map(({ id, label, hint }) => ({ value: id, label, hint })),
    }),
  }
}

/**
 * Open a named record
 * @param {ResolverContext} context - Resolver context
 * @return {Promise<AssistantProposal>} - Proposal
 */

export const resolveRecord: Resolver = async (context) => {
  const { parsed, request, page } = context
  const intent = parsed.intent!
  const family = FAMILIES[INTENT_KINDS[intent]!]!

  // Pointing word or bare list
  if (!parsed.subject) {
    const id = parsed.reference ? resolveReference(family.kind, page, request.memory) : null
    if (!id) return openListPage(intent, family.list, context)

    const known = request.memory[family.kind]
    return goTo({
      intent,
      href: family.detail(id),
      reply:
        known?.id === id
          ? fill(ASSISTANT_COPY.openRecord, { name: known.label })
          : ASSISTANT_COPY.openPointed,
    })
  }

  const found = await pickRecord(context, intent, family)

  return 'proposal' in found ? found.proposal : openHit(intent, family, found.hit)
}
