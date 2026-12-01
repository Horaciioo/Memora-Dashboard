import 'server-only'

import { bindSecretCipher } from '@/core/lib/crypto'
import { bindRateLimitStore } from '@/core/lib/http/rateLimit'
import { logger } from '@/core/lib/logger'
import { bindLiveTransport, deliverLive } from '@/core/lib/lives/chat/bus'
import type { LiveEnvelope } from '@/core/lib/lives/chat/bus'
import { LIVE_TOPICS } from '@/declarations/lives/topics'
import { readPushIds } from '@/core/lib/push'
import { runServiceStartSweep } from '@/core/services/lives/team/ServiceStartService'
import { markRemindersScheduled, runReminderSweep } from '@/core/services/calendar/attendance'
import { runBirthdayNotices } from '@/core/services/members/BirthdayNoticeService'
// Satellite on purpose, the push central reaches back into this file
import { deliverPushes, PushRetryError } from '@/core/services/push/DeliveryService'
import { recordEvent } from '@/core/services/system/activity/ActivityService'
import { runMaintenance } from '@/core/services/system/monitoring/MaintenanceService'
import { startLiveWatcher } from '@/core/services/lives/monitoring/LiveWatcher'
import { LIVE_WORKER_MODES, liveWorkerMode } from '@/declarations/lives/worker'
import { JOB_REGISTRY } from '@/declarations/system/infrastructure/jobs'
import Sharding from '@/managers/infrastructure/Core/Sharding'

// Survives dev hot reloads
const globalForRuntime = globalThis as unknown as { sharding?: Sharding }

let starting: Promise<Sharding> | null = null

/**
 * Back the rate limiter with Redis so every instance shares one counter
 * @param {Sharding} container - Infrastructure container
 * @return {void}
 */

const wireRateLimiter = (container: Sharding): void => {
  const cache = container.redis.cache
  if (!container.redis.isReady() || !cache) return

  // The declared prefix may already end with its separator
  const namespace = container.redis.prefix.replace(/:+$/, '')

  bindRateLimitStore({
    hit: async (key, windowSeconds) => {
      const namespaced = namespace ? `${namespace}:${key}` : key
      // Count and lifetime together
      const replies = await cache
        .multi()
        .incr(namespaced)
        .expire(namespaced, windowSeconds, 'NX')
        .ttl(namespaced)
        .exec()
      const [counted, , left] = (replies ?? []).map(([error, value]) => {
        if (error) throw error
        return Number(value)
      })

      return { count: counted ?? 0, resetSeconds: left && left > 0 ? left : windowSeconds }
    },
  })

  logger.info('[runtime] rate limiting is shared through Redis')
}

/**
 * Carry live signals through Redis so every instance hears them
 * @param {Sharding} container - Infrastructure container
 * @return {Promise<void>} - Wired
 */

const wireLiveBus = async (container: Sharding): Promise<void> => {
  if (!container.redis.isReady()) return

  const channel = `${container.redis.prefix}${LIVE_TOPICS.channel}`

  // Every message of the channel lands on the local bus
  container.redis.on('message', (heard: string, message: string) => {
    if (heard !== channel) return

    try {
      deliverLive(JSON.parse(message) as LiveEnvelope)
    } catch (error) {
      logger.warn('[runtime] unreadable live signal dropped', error)
    }
  })
  await container.redis.subscribe(channel)

  bindLiveTransport({
    publish: async (envelope) => {
      await container.redis.publish(channel, envelope)
    },
  })

  logger.info('[runtime] live signals are shared through Redis')
}

/**
 * Let stored secrets be encrypted at rest
 * @param {Sharding} container - Infrastructure container
 * @return {void}
 */

const wireCipher = (container: Sharding): void => {
  if (!container.config.isEnabled('encryption')) return

  // A switched on subject without its key must not look active
  if (!container.encryption.isReady()) {
    logger.error('[runtime] encryption is enabled but not ready, check ENCRYPTION_KEY')

    return
  }

  bindSecretCipher({
    encrypt: (value) => container.encryption.encrypt(value),
    decrypt: (value) => String(container.encryption.decrypt(value)),
  })

  logger.info('[runtime] secrets are encrypted at rest')
}

// Failed run kept in the journal
const journalFailure = async (name: string, run: () => Promise<unknown>): Promise<void> => {
  try {
    await run()
  } catch (error) {
    await recordEvent({
      eventType: 'JobFailed',
      origin: 'Scheduler',
      summary: name,
      error: {
        message: error instanceof Error ? error.message.split('\n')[0] : String(error),
        route: name,
        trace: error instanceof Error ? error.stack : undefined,
      },
    }).catch(() => undefined)

    throw error
  }
}

/**
 * Push one batch, a busy push service retried without filling the journal
 * @param {Record<string, unknown>} payload - Job payload
 * @return {Promise<void>} - Delivered
 */

const runPushJob = async (payload: Record<string, unknown>): Promise<void> => {
  try {
    await deliverPushes(readPushIds(payload))
  } catch (error) {
    // A busy push service is worth a retry, not a journal line
    if (error instanceof PushRetryError) throw error

    await journalFailure('push', () => Promise.reject(error))
  }
}

/**
 * Declare what each queue runs. Handlers are registered before the queues load
 * @param {Sharding} container - Infrastructure container
 * @return {void} - Registered
 */

const registerJobs = (container: Sharding): void => {
  container.queues.register({
    queueName: 'maintenance',
    process: () => journalFailure('maintenance', runMaintenance),
  })

  container.queues.register({
    queueName: 'reminders',
    process: () =>
      journalFailure('reminders', async () => {
        await runReminderSweep()
        await runServiceStartSweep()
      }),
  })

  container.queues.register({
    queueName: 'birthdays',
    process: () => journalFailure('birthdays', () => runBirthdayNotices()),
  })

  container.queues.register({
    queueName: 'push',
    process: ({ payload }) => runPushJob(payload),
  })
}

/**
 * Put every recurring job on its cron
 * @param {Sharding} container - Infrastructure container
 * @return {Promise<void>} - Scheduled
 */

const scheduleJobs = async (container: Sharding): Promise<void> => {
  if (!container.queues.isReady()) return

  for (const name of JOB_REGISTRY.keys) {
    const { schedule } = JOB_REGISTRY.get(name)
    if (schedule) await container.queues.schedule(name, schedule)
  }

  // A worker now owns the sweep
  markRemindersScheduled()

  logger.info('[runtime] scheduled jobs are running on their own')
}

/**
 * Boot the infrastructure once
 * @return {Promise<Sharding>} - Infrastructure container
 */

export const startRuntime = async (): Promise<Sharding> => {
  const existing = globalForRuntime.sharding
  if (existing?.isLoaded()) return existing

  if (starting) return starting

  const container = existing ?? new Sharding()
  globalForRuntime.sharding = container

  // Handlers exist before the queues open
  registerJobs(container)

  starting = container
    .load()
    .then(async () => {
      wireCipher(container)
      wireRateLimiter(container)
      await wireLiveBus(container)
      await scheduleJobs(container)

      // Platform sessions live here unless a separate worker keeps them
      if (liveWorkerMode() === LIVE_WORKER_MODES.inline) startLiveWatcher()

      return container
    })
    .finally(() => {
      starting = null
    })

  return starting
}

/**
 * Read the container without booting it
 * @return {Sharding | null} - Infrastructure container
 */

export const runtime = (): Sharding | null => globalForRuntime.sharding ?? null
