import 'server-only'

import { prisma } from '@/core/lib/db'
import { logger } from '@/core/lib/logger'
import { createCpuMeter, createLoopMeter } from '@/core/lib/system/processLoad'
import { NEXUS_OBSERVABILITY } from '@/declarations/nexus/observability'
import { SECOND_MS } from '@/utils/constants/time'

// One window of the server
const sample = async (loopMs: number, cpuShare: number): Promise<void> => {
  // Trivial query waits for connection
  const startedAt = performance.now()
  await prisma.$queryRaw`SELECT 1`
  const queryMs = Math.round(performance.now() - startedAt)

  const { loopDelayWarnMs, probeQueryWarnMs } = NEXUS_OBSERVABILITY
  if (loopMs < loopDelayWarnMs && queryMs < probeQueryWarnMs) return

  logger.warn(`[load] loop=${loopMs}ms query=${queryMs}ms cpu=${cpuShare.toFixed(2)}`)
}

/**
 * Log what slows server
 * @return {void}
 */

export const startLoadProbe = (): void => {
  const loop = createLoopMeter()
  const readCpu = createCpuMeter()
  readCpu()

  setInterval(() => {
    const loopMs = loop.p99Ms()
    loop.reset()
    void sample(loopMs, readCpu()).catch(() => logger.warn('[load] probe query failed'))
  }, NEXUS_OBSERVABILITY.loadProbeSeconds * SECOND_MS)
}
