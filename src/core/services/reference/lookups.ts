import 'server-only'

import { cache } from 'react'

import { prisma } from '@/core/lib/db'
import { ADMINISTRATION_ROLES } from '@/declarations/access/roles'
import { GONE_MEMBER_STATUSES } from '@/utils/constants/access/hierarchy'
import type { Account, Division, JobFunction, Priority, Youtuber } from '@prisma/client'

/**
 * Read the functions a member can be given
 * @return {Promise<JobFunction[]>} - Active functions
 */

export const activeFunctions = cache(async (): Promise<JobFunction[]> =>
  prisma.jobFunction.findMany({ where: { archived: false }, orderBy: { position: 'asc' } })
)

/**
 * Read the creators still being worked for
 * @return {Promise<Youtuber[]>} - Active creators
 */

export const activeYoutubers = cache(async (): Promise<Youtuber[]> =>
  prisma.youtuber.findMany({ where: { archived: false }, orderBy: { position: 'asc' } })
)

/**
 * Read encadrement accounts
 * @return {Promise<Account[]>} - Responsables and admins
 */

export const encadrementAccounts = cache(async (): Promise<Account[]> =>
  prisma.account.findMany({
    where: { role: { in: ADMINISTRATION_ROLES }, status: { notIn: GONE_MEMBER_STATUSES } },
    orderBy: { displayName: 'asc' },
  })
)

/**
 * Read every division
 * @return {Promise<Division[]>} - Divisions
 */

export const allDivisions = cache(async (): Promise<Division[]> =>
  prisma.division.findMany({ orderBy: { rank: 'asc' } })
)

/**
 * Read every priority
 * @return {Promise<Priority[]>} - Priorities
 */

export const allPriorities = cache(async (): Promise<Priority[]> =>
  prisma.priority.findMany({ orderBy: { weight: 'desc' } })
)
