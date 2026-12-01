import 'server-only'

import { prisma } from '@/core/lib/db'
import { logger } from '@/core/lib/logger'
import { defaultState } from '@/core/services/work/shared'
import { SYSTEM_TASK_KINDS } from '@/declarations/personal/groups'
import type { HomeTask } from '@/types/people/personal'
import { WorkflowPhases, WorkflowScopes } from '@/utils/constants/organisation/workflow'

/**
 * Identifier of mirrored task
 * @param {string} accountId - Owner
 * @param {string} key - Key of the home task
 * @return {string} - Unique system key
 */

const systemKeyOf = (accountId: string, key: string): string => `${accountId}:${key}`

/**
 * Open
 * @param {string} accountId - Owner
 * @param {HomeTask[]} tasks - What the timeline asks right now
 * @return {Promise<Set<string>>} - Keys of home tasks done
 */

export const syncSystemTasks = async (
  accountId: string,
  tasks: HomeTask[]
): Promise<Set<string>> => {
  const done = new Set<string>()

  try {
    const wanted = tasks.filter((task) => SYSTEM_TASK_KINDS.includes(task.kind))
    const [todoId, doneState, stored] = await Promise.all([
      defaultState(WorkflowScopes.Task),
      prisma.workflowState.findFirst({
        where: { scope: WorkflowScopes.Task, phase: WorkflowPhases.Done },
        orderBy: { position: 'asc' },
      }),
      prisma.task.findMany({
        where: { ownerId: accountId, systemKey: { startsWith: `${accountId}:` } },
        select: {
          id: true,
          systemKey: true,
          title: true,
          description: true,
          href: true,
          dueDate: true,
          state: { select: { phase: true } },
        },
      }),
    ])
    const byKey = new Map(stored.map((row) => [row.systemKey, row]))
    const currentKeys = new Set(wanted.map((task) => systemKeyOf(accountId, task.key)))

    // Opened by the timeline
    await prisma.task.createMany({
      skipDuplicates: true,
      data: wanted
        .filter((task) => !byKey.has(systemKeyOf(accountId, task.key)))
        .map((task) => ({
          systemKey: systemKeyOf(accountId, task.key),
          title: task.title,
          description: [task.context, task.description].filter(Boolean).join('\n\n') || null,
          href: task.href,
          dueDate: task.dueAt ? new Date(task.dueAt) : null,
          ownerId: accountId,
          stateId: todoId,
        })),
    })

    for (const task of wanted) {
      const row = byKey.get(systemKeyOf(accountId, task.key))
      if (!row) continue

      if (row.state?.phase === WorkflowPhases.Done) done.add(task.key)

      // Kept in line with the timeline
      const description = [task.context, task.description].filter(Boolean).join('\n\n') || null
      if (row.title !== task.title || row.href !== task.href || row.description !== description) {
        await prisma.task.update({
          where: { id: row.id },
          data: { title: task.title, href: task.href, description },
        })
      }
    }

    // Closed once timeline stops asking
    const closing = stored.filter(
      (row) =>
        row.systemKey && !currentKeys.has(row.systemKey) && row.state?.phase !== WorkflowPhases.Done
    )
    if (doneState && closing.length > 0) {
      await prisma.task.updateMany({
        where: { id: { in: closing.map((row) => row.id) } },
        data: { stateId: doneState.id },
      })
    }
  } catch (error) {
    // Home works from timeline alone
    logger.error('[system-tasks]', error)
  }

  return done
}

/**
 * Close open tasks with fragment key
 * @param {string} fragment - System key part for tasks
 * @param {string | null} [keepAccountId] - Owner whose task stays open
 * @return {Promise<void>} - Closed
 */

export const closeSystemTasks = async (
  fragment: string,
  keepAccountId: string | null = null
): Promise<void> => {
  try {
    const doneState = await prisma.workflowState.findFirst({
      where: { scope: WorkflowScopes.Task, phase: WorkflowPhases.Done },
      orderBy: { position: 'asc' },
    })
    if (!doneState) return

    await prisma.task.updateMany({
      where: {
        systemKey: { contains: fragment },
        ...(keepAccountId ? { NOT: { systemKey: { startsWith: `${keepAccountId}:` } } } : {}),
        OR: [{ stateId: null }, { state: { phase: { not: WorkflowPhases.Done } } }],
      },
      data: { stateId: doneState.id },
    })
  } catch (error) {
    // Next home read closes it anyway
    logger.error('[system-tasks]', error)
  }
}
