/**
 * Run at once
 * @param {() => void} run - Work to do
 * @param {number} waitMs - Window
 * @return {{ request: () => void, cancel: () => void }} - Trigger & stop
 */

export const coalesce = (run: () => void, waitMs: number) => {
  let timer: ReturnType<typeof setTimeout> | null = null
  let isDirty = false

  // Window closed
  const settle = () => {
    timer = null
    if (!isDirty) return
    isDirty = false
    run()
    timer = setTimeout(settle, waitMs)
  }

  return {
    request: () => {
      if (timer) {
        isDirty = true
        return
      }
      run()
      timer = setTimeout(settle, waitMs)
    },
    cancel: () => {
      if (timer) clearTimeout(timer)
      timer = null
      isDirty = false
    },
  }
}
