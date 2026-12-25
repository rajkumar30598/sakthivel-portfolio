import { useEffect, useRef, useState, type ReactNode } from 'react'

/** A list that swipes sideways when its cards don't fit. Arrows and dots appear only then. */
export default function SwipeRow({ className, label, children }: { className: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null)
  const [count, setCount] = useState(0)
  const [at, setAt] = useState(0)

  useEffect(() => {
    const ul = ref.current!
    const update = () => {
      const room = ul.scrollWidth - ul.clientWidth
      const n = ul.children.length
      setCount(room > 4 ? n : 0)
      setAt(room > 4 ? Math.round((ul.scrollLeft / room) * (n - 1)) : 0)
    }
    const resize = new ResizeObserver(update)
    resize.observe(ul)
    ul.addEventListener('scroll', update, { passive: true })
    return () => { resize.disconnect(); ul.removeEventListener('scroll', update) }
  }, [])

  const move = (dir: 1 | -1) => {
    const ul = ref.current!
    const [a, b] = ul.children as HTMLCollectionOf<HTMLElement>
    const behavior = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'
    ul.scrollBy({ left: dir * (b.offsetLeft - a.offsetLeft), behavior })
  }

  return (
    <div className="swipe">
      <ul ref={ref} className={className} aria-label={label} tabIndex={count ? 0 : undefined}>{children}</ul>
      {count > 0 && (
        <div className="ctl">
          <span className="dots" aria-hidden="true">{Array.from({ length: count }, (_, i) => <i key={i} className={i === at ? 'now' : undefined} />)}</span>
          <button type="button" aria-label={`Previous, ${label}`} disabled={at === 0} onClick={() => move(-1)}>←</button>
          <button type="button" aria-label={`Next, ${label}`} disabled={at === count - 1} onClick={() => move(1)}>→</button>
        </div>
      )}
    </div>
  )
}
