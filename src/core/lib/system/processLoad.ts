import 'server-only'

import { monitorEventLoopDelay } from 'node:perf_hooks'

import { NEXUS_OBSERVABILITY } from '@/declarations/nexus/observability'
import { MICROSECONDS_PER_MS, NANOSECONDS_PER_MS } from '@/utils/constants/time'

/**
 * Event loop delay since reset
 * @return {{ p99Ms: () => number, reset: () => void }} - Meter
 */

export const createLoopMeter = () => {
  const loop = monitorEventLoopDelay({ resolution: NEXUS_OBSERVABILITY.loopResolutionMs })
  loop.enable()

  return {
    p99Ms: (): number => Math.round(loop.percentile(99) / NANOSECONDS_PER_MS),
    reset: (): void => loop.reset(),
  }
}

/**
 * Core share between two reads
 * @return {() => number} - Share since last read
 */

export const createCpuMeter = (): (() => number) => {
  // First read covers whole uptime
  let last = { at: 0, usage: { user: 0, system: 0 } }

  return () => {
    const usage = process.cpuUsage()
    const at = performance.now()
    const spentMicros = usage.user - last.usage.user + usage.system - last.usage.system
    const elapsedMs = at - last.at
    last = { at, usage }

    return elapsedMs > 0 ? spentMicros / MICROSECONDS_PER_MS / elapsedMs : 0
  }
}
