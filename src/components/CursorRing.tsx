import { useEffect, useRef } from 'react'

/** Ring that follows a mouse. CSS keeps it hidden on touch screens and with reduced motion. */
export default function CursorRing() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ring = ref.current!
    if (getComputedStyle(ring).display === 'none') return
    const root = document.documentElement
    const move = (e: PointerEvent) => {
      const over = e.target instanceof Element && e.target.closest('a,button,summary')
      ring.style.opacity = '1'
      ring.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0) scale(${over ? 1.5 : 1})`
    }
    const leave = () => { ring.style.opacity = '0' }
    addEventListener('pointermove', move, { passive: true })
    root.addEventListener('pointerleave', leave)
    return () => {
      removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <div id="ring" ref={ref} aria-hidden="true" />
}
