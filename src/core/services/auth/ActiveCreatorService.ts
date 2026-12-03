import 'server-only'

import { cache } from 'react'

import { prisma } from '@/core/lib/db'
import { readActiveCreator } from '@/core/lib/auth/activeCreator'

/**
 * Find active creator
 * @return {Promise<string | null>} - Available creator identifier
 */

export const readAvailableActiveCreator = cache(async (): Promise<string | null> => {
  const active = await readActiveCreator()
  if (!active) return null

  const creator = await prisma.youtuber.findFirst({
    where: { id: active, archived: false },
    select: { id: true },
  })

  return creator?.id ?? null
})
