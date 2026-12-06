import type { Instrumentation } from 'next'

/**
 * Boot server infrastructure once per process
 * @return {Promise<void>} - Started
 */

export const register = async (): Promise<void> => {
  // Each runtime loads its Sentry entry
  if (process.env.NEXT_RUNTIME === 'edge') {
    await import('../sentry.edge.config')

    return
  }

  // Only Node.js runtime carries managers
  if (process.env.NEXT_RUNTIME !== 'nodejs') return

  // Servers run in UTC
  const { APP_TIME_ZONE } = await import('@/declarations/app')
  process.env.TZ = APP_TIME_ZONE

  await import('../sentry.server.config')

  // Owner settings first
  const { loadConfigOverlay } = await import('@/core/lib/configuration/loadOverlay')
  await loadConfigOverlay()

  const { startRuntime } = await import('@/managers/infrastructure/Core/runtime')

  try {
    await startRuntime()
  } catch (error) {
    // Failed boot spares server
    console.error('[instrumentation] infrastructure failed to start', error)
  }

  // Nothing escapes unseen
  const { watchProcessErrors } = await import('@/core/services/system/monitoring/processErrors')
  watchProcessErrors()

  // Names what slows the server
  const { startLoadProbe } = await import('@/core/lib/nexus/observe/loadProbe')
  startLoadProbe()

  // Sockets work without Redis
  const { wireRealtime } = await import('@/core/lib/realtime/server')
  wireRealtime()
}

/**
 * Report a server-side exception
 * @param {unknown} error - Caught exception
 * @param {Instrumentation.RequestInfo} request - Failing request
 * @param {Instrumentation.ErrorContext} context - Where it failed
 * @return {Promise<void>} - Reported
 */

export const onRequestError: Instrumentation.onRequestError = async (error, request, context) => {
  const { captureRequestError } = await import('@/core/lib/sentry')

  captureRequestError(error, request, context)

  // Rendering failures reach the console too
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { recordError } = await import('@/core/services/system/monitoring/ErrorEventService')
    await recordError({
      severity: 'ERROR',
      source: 'SERVER',
      error,
      route: `${request.method} ${request.path}`,
      context: { routeType: context.routeType, routePath: context.routePath },
    })
  }
}
