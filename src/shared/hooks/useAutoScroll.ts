import { useEffect, useState } from 'react'

/** Opt-in only. Manual interactions always take precedence over the reading mode. */
export function useAutoScroll() {
  const [running, setRunning] = useState(false)
  const [activated, setActivated] = useState(false)

  function toggle() {
    setActivated(true)
    setRunning(value => !value)
  }

  useEffect(() => {
    if (!running) return

    let frame = 0
    let lastTime = 0
    let remainder = 0
    const stop = () => setRunning(false)
    const isControl = (event: Event) =>
      event.target instanceof Element && Boolean(event.target.closest('[data-auto-scroll-control]'))
    const manualPointer = (event: PointerEvent) => {
      if (!isControl(event)) stop()
    }
    const manualKey = (event: KeyboardEvent) => {
      if (isControl(event) && ['Enter', ' '].includes(event.key)) return
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Tab', 'Escape', 'Enter'].includes(event.key)) stop()
    }
    const editing = (event: FocusEvent) => {
      if (event.target instanceof Element && event.target.matches('input, textarea, select, [contenteditable="true"]')) stop()
    }
    const visibility = () => { if (document.hidden) stop() }
    const tick = (now: number) => {
      // Stop even if a gallery dialog is opened through the keyboard or another control.
      if (document.hidden || document.querySelector('dialog[open]')) { stop(); return }
      const root = document.scrollingElement
      if (!root || root.scrollHeight - root.clientHeight - root.scrollTop <= 2) {
        setRunning(false); setActivated(false); return
      }
      if (lastTime) {
        const speed = Math.max(38, Math.min(58, window.innerHeight * .055))
        remainder += speed * Math.min(now - lastTime, 50) / 1000
        const whole = Math.floor(remainder)
        if (whole > 0) {
          remainder -= whole
          window.scrollBy({ top: whole, behavior: 'instant' })
        }
      }
      lastTime = now
      frame = window.requestAnimationFrame(tick)
    }
    document.addEventListener('pointerdown', manualPointer, { capture: true, passive: true })
    document.addEventListener('wheel', stop, { capture: true, passive: true })
    document.addEventListener('keydown', manualKey, true)
    document.addEventListener('focusin', editing, true)
    document.addEventListener('visibilitychange', visibility)
    frame = window.requestAnimationFrame(tick)
    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('pointerdown', manualPointer, true)
      document.removeEventListener('wheel', stop, true)
      document.removeEventListener('keydown', manualKey, true)
      document.removeEventListener('focusin', editing, true)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [running])

  return { running, activated, toggle }
}
