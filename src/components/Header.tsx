import { useEffect, useRef, useState } from 'react'
import Logo from './Logo'

const links = ['Services', 'Process', 'Projects', 'Experience', 'About']

export default function Header() {
  const [open, setOpen] = useState(false)
  const [here, setHere] = useState('')
  const bar = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const outside = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setOpen(false) }
    addEventListener('keydown', key)
    addEventListener('pointerdown', outside)
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', outside) }
  }, [open])

  // Marks the section in the middle of the screen
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) setHere(e.target.id)
        else setHere((now) => (now === e.target.id ? '' : now))
      }
    }, { rootMargin: '-45% 0px -54% 0px' })
    document.querySelectorAll('section[id]').forEach((s) => seen.observe(s))
    return () => seen.disconnect()
  }, [])

  return (
    <header ref={bar}>
      <div className="w">
        <a className="logo" href="#top" aria-label="S4, Sakthivel Vellaidurai, back to top" onClick={() => setOpen(false)}><Logo /></a>
        <nav id="menu" className={open ? 'open' : undefined} aria-label="Main">
          {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} aria-current={here === l.toLowerCase() ? 'location' : undefined} onClick={() => setOpen(false)}>{l}</a>)}
          <a className="only-phone" href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
        <a className="pill on" href="#contact" onClick={() => setOpen(false)}>Discuss a project</a>
        <button ref={toggle} className="burger" type="button" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} /></svg>
        </button>
      </div>
    </header>
  )
}
