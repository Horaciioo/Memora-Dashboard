/**
 * Stream shared by tab listeners
 * @typedef {Object} SharedStream
 */

interface SharedStream {
  source: EventSource
  listeners: number
}

// One connection per route
const streams = new Map<string, SharedStream>()

/**
 * Listen to a stream event
 * @param {string} url - Stream route
 * @param {string} event - Event name
 * @param {() => void} handler - Listener
 * @return {() => void} - Stop listening
 */

export const listenStream = (url: string, event: string, handler: () => void): (() => void) => {
  // Browser reconnects after drop
  const stream = streams.get(url) ?? { source: new EventSource(url), listeners: 0 }
  streams.set(url, stream)
  stream.listeners += 1
  stream.source.addEventListener(event, handler)

  return () => {
    stream.source.removeEventListener(event, handler)
    stream.listeners -= 1
    if (stream.listeners > 0) return
    stream.source.close()
    streams.delete(url)
  }
}
