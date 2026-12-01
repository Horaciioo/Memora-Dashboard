import 'server-only'

import { prisma } from '@/core/lib/db'
import { readOrigin } from '@/core/lib/http/requestOrigin'
import type { ChangeSummary } from '@/core/services/system/activity/changes'
import { PAGINATION_SETTINGS } from '@/declarations/configurations/settings'
import {
  EVENT_LEVELS,
  EVENT_ORIGINS,
  EVENT_TYPES,
  LOG_LEVELS,
} from '@/utils/constants/organisation/events'
import type {
  EventOriginName,
  EventTypeName,
  LogLevelName,
} from '@/utils/constants/organisation/events'
import type { Prisma } from '@prisma/client'

/**
 * Fact worth keeping in the journal
 * @typedef {Object} EventInput
 * @property {EventTypeName} eventType - Event kind
 * @property {EventOriginName} [origin] - Where it came from
 * @property {LogLevelName} [level] - Severity
 * @property {string} [actorId] - Who did it
 * @property {string} [subjectId] - Whose file it lands on
 * @property {string} [targetType] - Target resource kind
 * @property {string} [targetId] - Target resource identifier
 * @property {string} summary - One line description
 * @property {ChangeSummary | null} [change] - What an edit moved
 * @property {ActivityError} [error] - Failure behind the event
 * @property {ActivitySubject} [subject] - What the event is about
 * @property {Prisma.InputJsonValue} [payload] - Extra detail
 */

/**
 * What an event is about, shown under its sentence
 * @typedef {Object} ActivitySubject
 * @property {string[]} parts - Short facts, most precise first
 * @property {string} [network] - Platform whose logo leads the line
 */

export interface ActivitySubject {
  parts: string[]
  network?: string
}

/**
 * Failure kept with an entry
 * @typedef {Object} ActivityError
 * @property {string} message - What went wrong
 * @property {string} route - Request that failed
 * @property {string} [trace] - Stack of the failure
 */

export interface ActivityError {
  message: string
  route: string
  trace?: string
}

export interface EventInput {
  eventType: EventTypeName
  origin?: EventOriginName
  level?: LogLevelName
  actorId?: string | null
  subjectId?: string | null
  targetType?: string
  targetId?: string
  summary: string
  change?: ChangeSummary | null
  error?: ActivityError
  subject?: ActivitySubject
  payload?: Prisma.InputJsonValue
}

/**
 * Stored shape of an event's detail
 * @param {EventInput} input - Event to record
 * @return {Prisma.InputJsonValue | undefined} - Payload
 */

const toPayload = (input: EventInput): Prisma.InputJsonValue | undefined => {
  if (!input.change && !input.error && !input.subject) return undefined

  return {
    ...(input.change ? { change: input.change } : {}),
    ...(input.error ? { error: input.error } : {}),
    ...(input.subject ? { subject: input.subject } : {}),
  } as Prisma.InputJsonValue
}

/**
 * Write one journal entry
 * @param {EventInput} input - Event to record
 * @return {Promise<void>} - Recorded
 */

export const recordEvent = async (input: EventInput): Promise<void> => {
  // Request context
  const origin = await readOrigin()
  const level = input.level ?? EVENT_LEVELS[input.eventType] ?? 'Info'

  await prisma.activityLog.create({
    data: {
      eventType: EVENT_TYPES.ids[input.eventType],
      origin: EVENT_ORIGINS.ids[input.origin ?? (origin.byAssistant ? 'Assistant' : 'User')],
      level: LOG_LEVELS.ids[level],
      ip: origin.ip,
      userAgent: origin.userAgent,
      route: origin.route,
      requestId: origin.requestId,
      actorId: input.actorId ?? null,
      subjectId: input.subjectId ?? null,
      targetType: input.targetType,
      targetId: input.targetId,
      summary: input.summary,
      payload: input.payload ?? toPayload(input),
    },
  })
}

/**
 * Journal entry ready for display
 * @typedef {Object} ActivityEntry
 * @property {EventTypeName | null} event - Event kind
 * @property {string} id - Entry identifier
 * @property {string} origin - Origin label
 * @property {LogLevelName} level - Severity
 * @property {string | null} ip - Client address
 * @property {string | null} userAgent - Client software
 * @property {string | null} route - Request path
 * @property {string} summary - One line description
 * @property {string | null} actorName - Who did it
 * @property {string | null} actorAvatar - Portrait of who did it
 * @property {string} createdAt - ISO timestamp
 * @property {string | null} targetType - Target resource kind
 * @property {string | null} targetId - Target resource identifier
 * @property {ChangeSummary | null} change - What the edit moved
 * @property {ActivityError | null} error - Failure behind the entry
 * @property {ActivitySubject | null} subject - What the entry is about
 */

export interface ActivityEntry {
  id: string
  event: EventTypeName | null
  origin: string
  level: LogLevelName
  ip: string | null
  userAgent: string | null
  route: string | null
  summary: string
  actorName: string | null
  actorAvatar: string | null
  createdAt: string
  targetType: string | null
  targetId: string | null
  change: ChangeSummary | null
  error: ActivityError | null
  subject: ActivitySubject | null
}

// Stored payload read as a loose record
const asRecord = (value: unknown): Record<string, unknown> | null =>
  value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null

// Mod actions live in the reports
const NOT_MOD_ACTION = { eventType: { not: EVENT_TYPES.ids.ModerationActed } }

/**
 * Read the change description off a stored payload
 * @param {Prisma.JsonValue} payload - Stored payload
 * @return {ChangeSummary | null} - Change description
 */

const readChange = (payload: Prisma.JsonValue): ChangeSummary | null => {
  const change = asRecord(asRecord(payload)?.change)
  if (!change || typeof change.verb !== 'string' || typeof change.rest !== 'string') return null

  const lines = Array.isArray(change.lines) ? (change.lines as ChangeSummary['lines']) : undefined

  return { verb: change.verb, rest: change.rest, ...(lines ? { lines } : {}) }
}

/**
 * Read the failure off a stored payload
 * @param {Prisma.JsonValue} payload - Stored payload
 * @return {ActivityError | null} - Failure
 */

const readError = (payload: Prisma.JsonValue): ActivityError | null => {
  const error = asRecord(asRecord(payload)?.error)
  if (!error || typeof error.message !== 'string') return null

  return {
    message: error.message,
    route: typeof error.route === 'string' ? error.route : '',
    ...(typeof error.trace === 'string' ? { trace: error.trace } : {}),
  }
}

/**
 * Read what the entry is about off a stored payload
 * @param {Prisma.JsonValue} payload - Stored payload
 * @return {ActivitySubject | null} - Subject
 */

const readSubject = (payload: Prisma.JsonValue): ActivitySubject | null => {
  const subject = asRecord(asRecord(payload)?.subject)
  if (!subject || !Array.isArray(subject.parts)) return null

  const parts = subject.parts.filter((part): part is string => typeof part === 'string')
  if (parts.length === 0) return null

  return { parts, ...(typeof subject.network === 'string' ? { network: subject.network } : {}) }
}

// Row shape every reader maps from
export type ActivityRow = Prisma.ActivityLogGetPayload<{
  include: { actor: { select: { displayName: true; avatarUrl: true } } }
}>

/**
 * Map a journal row to its display shape
 * @param {ActivityRow} row - Journal row with its actor
 * @return {ActivityEntry} - Journal entry
 */

export const toEntry = (row: ActivityRow): ActivityEntry => ({
  id: row.id,
  event: EVENT_TYPES.byId(row.eventType)?.name ?? null,
  origin: EVENT_ORIGINS.label(row.origin),
  level: LOG_LEVELS.byId(row.level)?.name ?? 'Info',
  ip: row.ip,
  userAgent: row.userAgent,
  route: row.route,
  summary: row.summary,
  actorName: row.actor?.displayName ?? null,
  actorAvatar: row.actor?.avatarUrl ?? null,
  createdAt: row.createdAt.toISOString(),
  targetType: row.targetType,
  targetId: row.targetId,
  change: readChange(row.payload),
  error: readError(row.payload),
  subject: readSubject(row.payload),
})

/**
 * Read the journal of one member
 * @param {string} accountId - Account identifier
 * @param {number} [take] - Entry count
 * @param {string[]} [skippedTargets] - Target kinds read elsewhere
 * @return {Promise<ActivityEntry[]>} - Journal entries
 */

export const readMemberActivity = async (
  accountId: string,
  take: number = PAGINATION_SETTINGS.defaultPerPage,
  skippedTargets: string[] = []
): Promise<ActivityEntry[]> => {
  const rows = await prisma.activityLog.findMany({
    where: {
      AND: [
        { OR: [{ subjectId: accountId }, { actorId: accountId }] },
        NOT_MOD_ACTION,
        // Null targets stay in
        { OR: [{ targetType: null }, { targetType: { notIn: skippedTargets } }] },
      ],
    },
    include: { actor: { select: { displayName: true, avatarUrl: true } } },
    orderBy: { createdAt: 'desc' },
    take,
  })

  return rows.map(toEntry)
}

/**
 * Read the journal entries matching a filter
 * @param {Prisma.ActivityLogWhereInput} where - Rows wanted
 * @param {number} [take] - Entry count
 * @return {Promise<ActivityEntry[]>} - Journal entries
 */

export const readActivityWhere = async (
  where: Prisma.ActivityLogWhereInput,
  take: number = PAGINATION_SETTINGS.defaultPerPage
): Promise<ActivityEntry[]> => {
  const rows = await prisma.activityLog.findMany({
    where: { AND: [where, NOT_MOD_ACTION] },
    include: { actor: { select: { displayName: true, avatarUrl: true } } },
    orderBy: { createdAt: 'desc' },
    take,
  })

  return rows.map(toEntry)
}

/**
 * Read the journal of one record
 * @param {string} targetType - Target resource kind
 * @param {string} targetId - Target resource identifier
 * @param {number} [take] - Entry count
 * @return {Promise<ActivityEntry[]>} - Journal entries
 */

export const readRecordActivity = (
  targetType: string,
  targetId: string,
  take?: number
): Promise<ActivityEntry[]> => readActivityWhere({ targetType, targetId }, take)

/**
 * Read the journal of one record together with the one of its children
 * @param {string} targetType - Target resource kind
 * @param {string} targetId - Target resource identifier
 * @param {string} childType - Kind of the children
 * @param {string[]} childIds - Children identifiers
 * @return {Promise<ActivityEntry[]>} - Journal entries
 */

export const readRecordTreeActivity = (
  targetType: string,
  targetId: string,
  childType: string,
  childIds: string[]
): Promise<ActivityEntry[]> =>
  readActivityWhere({
    OR: [
      { targetType, targetId },
      { targetType: childType, targetId: { in: childIds } },
    ],
  })

/**
 * Read the latest journal entries
 * @param {number} [take] - Entry count
 * @return {Promise<ActivityEntry[]>} - Journal entries
 */

export const readRecentActivity = async (
  take: number = PAGINATION_SETTINGS.defaultPerPage
): Promise<ActivityEntry[]> => {
  const rows = await prisma.activityLog.findMany({
    where: NOT_MOD_ACTION,
    include: { actor: { select: { displayName: true, avatarUrl: true } } },
    orderBy: { createdAt: 'desc' },
    take,
  })

  return rows.map(toEntry)
}
