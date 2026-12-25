import { useEffect, useRef } from 'react'

type P2 = [number, number]
type P3 = [x: number, h: number, z: number]

/** Camera height and distance, in the same units as the model. */
const EYE = 2.6
const DIST = 14
const BUILD_MS = 2600

const TREES_BACK: P2[] = [[-2.8, 1.9], [-1.9, 2.2], [-2.85, 0.7], [0.6, 2.25]]
const TREES_FRONT: P2[] = [[2.75, -0.2], [2.8, -1.2], [-2.8, -1.45]]

/** Draws one frame. `t` is milliseconds since the start; `built` runs from 0 to 1. */
function drawScene(g: CanvasRenderingContext2D, W: number, H: number, yaw: number, t: number, built: number) {
  const ca = Math.cos(yaw), sa = Math.sin(yaw)
  const u = Math.min(W / 8.8, H / 8.75)
  const at = ([x, h, z]: P3): P2 => {
    const k = DIST / (DIST + x * sa + z * ca)
    return [W / 2 + (x * ca - z * sa) * u * k, H * 0.825 + ((EYE - h) * k - EYE) * u]
  }
  const trace = (pts: P3[]) => {
    pts.forEach((p, i) => { const [x, y] = at(p); if (i) g.lineTo(x, y); else g.moveTo(x, y) })
    g.closePath()
  }
  const poly = (pts: P3[], fill: string) => { g.beginPath(); trace(pts); g.fillStyle = fill; g.fill() }
  const line = (pts: P3[], color: string, width: number) => {
    g.beginPath()
    pts.forEach((p, i) => { const [x, y] = at(p); if (i) g.lineTo(x, y); else g.moveTo(x, y) })
    g.strokeStyle = color; g.lineWidth = Math.max(1, width * u); g.stroke()
  }
  // The two walls and the roof that face the viewer
  const front = (x0: number, x1: number, h0: number, h1: number, z: number): P3[] => [[x0, h0, z], [x1, h0, z], [x1, h1, z], [x0, h1, z]]
  const side = (x: number, z0: number, z1: number, h0: number, h1: number): P3[] => [[x, h0, z0], [x, h0, z1], [x, h1, z1], [x, h1, z0]]
  const flat = (x0: number, x1: number, z0: number, z1: number, h: number): P3[] => [[x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]]
  const box = (x0: number, x1: number, z0: number, z1: number, h0: number, h1: number, a: string, b: string, top: string) => {
    if (h1 < EYE) poly(flat(x0, x1, z0, z1, h1), top)
    poly(side(x0, z0, z1, h0, h1), b)
    poly(front(x0, x1, h0, h1, z0), a)
  }

  // Windows are collected by colour, then filled in one go
  const glow: P3[][] = [], glassA: P3[][] = [], glassB: P3[][] = []
  const flush = (list: P3[][], fill: string) => {
    if (!list.length) return
    g.beginPath(); list.forEach(trace); g.fillStyle = fill; g.fill(); list.length = 0
  }
  const lit = (seed: number) => {
    const phase = (Math.sin(seed * 12.9898) * 43758.5453) % 1
    return built > 0.55 && (Math.abs(phase) + t * 0.000025) % 1 < 0.4 * Math.min(1, (built - 0.55) * 3)
  }
  const windows = (x0: number, x1: number, z0: number, z1: number, base: number, top: number, floor: number, limit: number, seed: number) => {
    const bay = 0.215, pad = 0.12
    const nx = Math.round((x1 - x0 - pad * 2) / bay), nz = Math.round((z1 - z0 - pad * 2) / bay)
    const bx = (x1 - x0 - pad * 2) / nx, bz = (z1 - z0 - pad * 2) / nz
    for (let h = base; h + floor * 0.6 < top; h += floor) {
      if (h + floor * 0.62 > limit) break
      const a = h, b = h + floor * 0.58
      for (let i = 0; i < nx; i++) {
        const x = x0 + pad + i * bx
        ;(lit(seed++) ? glow : glassA).push(front(x + 0.018, x + bx - 0.018, a, b, z0))
      }
      for (let i = 0; i < nz; i++) {
        const z = z0 + pad + i * bz
        ;(lit(seed++) ? glow : glassB).push(side(x0, z + 0.018, z + bz - 0.018, a, b))
      }
    }
    flush(glassA, '#0f6f76'); flush(glassB, '#0a4b52'); flush(glow, '#ffd88a')
  }
  const tree = ([x, z]: P2) => {
    line([[x, 0, z], [x, 0.32, z]], '#7a5c44', 0.05)
    const [cx, cy] = at([x, 0.58, z]), r = 0.27 * u
    g.fillStyle = '#1c7c68'; g.beginPath(); g.ellipse(cx, cy, r, r * 1.3, 0, 0, 7); g.fill()
    g.fillStyle = '#35a285'; g.beginPath(); g.ellipse(cx - r * 0.22, cy - r * 0.2, r * 0.68, r * 0.95, 0, 0, 7); g.fill()
  }

  g.clearRect(0, 0, W, H)
  g.lineJoin = g.lineCap = 'round'

  // Site: lawn, road, paving and shadow
  poly(side(-3.3, -2.75, 2.6, -0.16, 0), '#0d5a57')
  poly(front(-3.3, 3.3, -0.16, 0, -2.75), '#0f6a65')
  poly(flat(-3.3, 3.3, -2.75, 2.6, 0), '#2b8f7b')
  poly(flat(-3.3, 3.3, -2.6, -1.85, 0), '#143f45')
  for (let x = -3.1; x < 3.1; x += 0.62) poly(flat(x, x + 0.32, -2.245, -2.205, 0), '#d9ecea')
  poly(flat(-2.35, 2.35, -1.68, 1.65, 0), '#a9cfc9')
  poly(flat(-0.62, 0.42, -1.85, -1.4, 0), '#dcebe8')
  poly([[2.1, 0, -1.4], [2.95, 0, -0.95], [2.95, 0, 1.75], [2.1, 0, 1.4]], '#0a403f66')
  TREES_BACK.forEach(tree)

  // Crane: lattice mast, turning jib, trolley and load
  const cx = 2.95, cz = 1.5, jh = 6.35
  const swing = Math.PI + 0.42 + Math.sin(t * 0.00022) * 0.16
  const dx = Math.cos(swing), dz = Math.sin(swing)
  const along = (d: number, h: number): P3 => [cx + dx * d, h, cz + dz * d]
  const steel = '#ff7d5f'
  for (const o of [-0.09, 0.09]) line([[cx + o, 0, cz], [cx + o, jh, cz]], steel, 0.032)
  const mast: P3[] = [], truss: P3[] = []
  for (let h = 0, i = 0; h <= jh; h += 0.24, i++) mast.push([cx + (i % 2 ? 0.09 : -0.09), h, cz])
  line(mast, steel, 0.018)
  for (let d = -1, i = 0; d <= 4; d += 0.2, i++) truss.push(along(d, i % 2 ? jh + 0.19 : jh))
  line(truss, steel, 0.018)
  line([along(-1, jh), along(4, jh)], steel, 0.032)
  line([along(-1, jh + 0.19), along(3.9, jh + 0.19)], steel, 0.026)
  line([along(-1, jh + 0.19), [cx, jh + 0.72, cz], along(2.7, jh + 0.19)], '#ffb39f', 0.014)
  poly([along(-1.05, jh - 0.3), along(-0.68, jh - 0.3), along(-0.68, jh + 0.05), along(-1.05, jh + 0.05)], '#dcebe8')
  const trolley = 2.7 + Math.sin(t * 0.00035) * 0.75
  const hook = jh - 0.5 + Math.sin(t * 0.0005) * 0.07
  line([along(trolley, jh), along(trolley, hook)], '#e9f6f4', 0.012)
  poly([along(trolley - 0.27, hook), along(trolley + 0.27, hook), along(trolley + 0.27, hook - 0.09), along(trolley - 0.27, hook - 0.09)], '#ffd88a')

  // Buildings, back to front
  const A = '#f4fbfa', B = '#a5cbc8', TOP = '#cfe4e1'
  const rise = (h0: number, h1: number, from: number, to: number) => h0 + (h1 - h0) * Math.max(0, Math.min(1, (built - from) / (to - from)))
  const podium = rise(0, 1, 0, 0.22), wing = rise(1, 2.92, 0.2, 0.6), tower = rise(1, 5.3, 0.2, 1)
  box(-2.1, 2.1, -1.4, 1.4, 0, podium, A, B, TOP)
  windows(-2.1, 2.1, -1.4, 1.4, 0.56, 1, 0.44, podium, 1)
  if (podium >= 1) {
    box(0.75, 1.85, -0.75, 1.05, 1, wing, '#d3e7e4', B, TOP)
    windows(0.75, 1.85, -0.75, 1.05, 1.16, 2.86, 0.44, wing, 300)
    box(-1.45, 0.75, -0.95, 1.05, 1, tower, '#ffffff', '#93bebb', TOP)
    windows(-1.45, 0.75, -0.95, 1.05, 1.16, 4.66, 0.44, tower, 700)
  }
  // Roof band and hospital sign
  if (built >= 1) {
    poly(side(-1.45, -0.95, 1.05, 5.22, 5.3), '#d6421d'); poly(front(-1.45, 0.75, 5.22, 5.3, -0.95), '#ff6b4a')
    const sign = (h0: number, h1: number, a: number, b: number, fill: string) => poly(front(a, b, h0, h1, -0.96), fill)
    sign(4.66, 5.14, -0.59, -0.11, '#ff6b4a')
    sign(4.74, 5.06, -0.4, -0.3, '#fff'); sign(4.85, 4.95, -0.51, -0.19, '#fff')
  }
  // Entrance: glowing doors under a coral canopy
  if (podium >= 1) {
    poly(front(-0.55, 0.35, 0, 0.42, -1.405), '#ffe3a6')
    for (const x of [-0.325, -0.1, 0.125]) line([[x, 0, -1.41], [x, 0.42, -1.41]], '#0a4b52', 0.022)
    box(-0.72, 0.52, -1.72, -1.4, 0.45, 0.53, '#ff6b4a', '#c9431f', '#ff8a6e')
    for (const x of [-0.68, 0.48]) line([[x, 0, -1.7], [x, 0.45, -1.7]], '#f4fbfa', 0.028)
  }
  TREES_FRONT.forEach(tree)

  // Ambulance crossing the site, fading at both ends of the road
  const run = (t % 11000) / 11000, ax = 2.75 - run * 5.9
  g.globalAlpha = Math.max(0, Math.min(1, run * 9, (1 - run) * 9))
  const z0 = -2.52, z1 = -2.24
  box(ax, ax + 0.2, z0, z1, 0.07, 0.28, '#f4fbfa', '#b9d6d3', '#fff')
  box(ax + 0.2, ax + 0.72, z0, z1, 0.07, 0.42, '#fff', '#b9d6d3', '#eef7f5')
  poly(front(ax + 0.04, ax + 0.18, 0.17, 0.26, z0 - 0.005), '#0a4b52')
  poly(side(ax - 0.005, z0 + 0.03, z1 - 0.03, 0.17, 0.26), '#0a4b52')
  poly(front(ax, ax + 0.72, 0.12, 0.16, z0 - 0.005), '#ff6b4a')
  poly(front(ax + 0.42, ax + 0.47, 0.2, 0.38, z0 - 0.005), '#ff6b4a'); poly(front(ax + 0.355, ax + 0.535, 0.265, 0.315, z0 - 0.005), '#ff6b4a')
  for (const w of [0.14, 0.57]) { const [wx, wy] = at([ax + w, 0.06, z0]); g.fillStyle = '#06282b'; g.beginPath(); g.arc(wx, wy, 0.065 * u, 0, 7); g.fill() }
  const [bx, by] = at([ax + 0.27, 0.46, -2.38])
  g.fillStyle = Math.sin(t * 0.008) > 0 ? '#ff6b4a' : '#8fe6ff'; g.beginPath(); g.arc(bx, by, 0.042 * u, 0, 7); g.fill()
  g.globalAlpha = 1
}

/** Animated 3D hospital. Builds once, then idles. Pauses when off screen or in a hidden tab. */
export default function HospitalCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current!
    const g = cv.getContext('2d')
    if (!g) return
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches
    const start = performance.now()
    let W = 0, H = 0, raf = 0, last = 0, visible = true, aim = 0, turn = 0

    const draw = (now: number) => {
      if (!W || !H) return
      const t = still ? 4200 : Math.max(0, now - start)
      const p = still ? 1 : Math.min(1, t / BUILD_MS)
      turn += (aim - turn) * 0.07
      drawScene(g, W, H, 0.45 + (still ? 0 : Math.sin(t * 0.0003) * 0.13) + turn, t, 1 - (1 - p) ** 2)
    }
    const loop = (now: number) => {
      raf = 0
      if (!visible || document.hidden) return
      if (now - last > 30) { last = now; draw(now) }
      raf = requestAnimationFrame(loop)
    }
    const play = () => { if (!still && !raf) raf = requestAnimationFrame(loop) }

    const resize = new ResizeObserver(() => {
      const d = Math.min(devicePixelRatio || 1, 2)
      W = cv.clientWidth; H = cv.clientHeight
      cv.width = W * d; cv.height = H * d
      g.setTransform(d, 0, 0, d, 0, 0)
      draw(performance.now())
    })
    const inView = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) play() })
    const follow = (e: PointerEvent) => { if (e.pointerType === 'mouse') aim = (e.clientX / innerWidth - 0.5) * 0.4 }
    addEventListener('pointermove', follow, { passive: true })
    resize.observe(cv)
    inView.observe(cv)
    document.addEventListener('visibilitychange', play)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', follow)
      resize.disconnect()
      inView.disconnect()
      document.removeEventListener('visibilitychange', play)
    }
  }, [])

  return <canvas id="c" ref={ref} role="img" aria-label="A 3D model of a hospital being built, with lit windows, a crane, trees and an ambulance" />
}
