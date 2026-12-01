/**
 * Frame loop of a sea
 * @typedef {Object} OceanLoopHooks
 * @property {(now: number) => void} tick - Paints one frame itself
 * @property {() => void} wake - Called back on resize & sight
 * @property {() => void} rest - Called back when loop stops
 */

export interface OceanLoopHooks {
  tick: (now: number) => void
  wake: () => void
  rest: () => void
}

/**
 * Frame loop while tab shown
 * @param {HTMLElement} element - Painted element
 * @param {OceanLoopHooks} hooks - Frame & wake-ups
 * @return {() => void} - Stops the loop & its watchers
 */

export const oceanLoop = (element: HTMLElement, { tick, wake, rest }: OceanLoopHooks) => {
  let frameId = 0
  let isSeen = true
  const run = (now: number) => {
    frameId = requestAnimationFrame(run)
    tick(now)
  }
  const sync = () => {
    const shouldRun = isSeen && document.visibilityState === 'visible'
    if (shouldRun && !frameId) {
      wake()
      frameId = requestAnimationFrame(run)
    }
    if (!shouldRun && frameId) {
      cancelAnimationFrame(frameId)
      frameId = 0
      rest()
    }
  }
  const sizer = new ResizeObserver(wake)
  sizer.observe(element)
  const sight = new IntersectionObserver(([entry]) => {
    isSeen = entry?.isIntersecting ?? true
    sync()
  })
  sight.observe(element)
  document.addEventListener('visibilitychange', sync)
  sync()

  return () => {
    cancelAnimationFrame(frameId)
    frameId = 0
    sizer.disconnect()
    sight.disconnect()
    document.removeEventListener('visibilitychange', sync)
  }
}
