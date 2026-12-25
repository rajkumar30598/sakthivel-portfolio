import type { ReactNode } from 'react'

export type SceneName = 'towers' | 'desert' | 'family' | 'glass'

const GROUND = 252
const steps = (from: number, to: number, by: number) => {
  const out: number[] = []
  for (let v = from; v < to; v += by) out.push(v)
  return out
}

/** Shared gradients. Rendered once, beside the project list. */
export function SceneDefs() {
  const fade = (id: string, a: string, b: string, slant = false) => (
    <linearGradient id={id} x1="0" y1="0" x2={slant ? '1' : '0'} y2="1"><stop stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
  )
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        {fade('sky-day', '#8fd0d2', '#e6f6f3')}
        {fade('sky-sand', '#f6b98a', '#fff0d9')}
        {fade('sky-soft', '#a5d8e6', '#f1f8ee')}
        {fade('sky-dusk', '#4d8f9f', '#ffd9c2')}
        {fade('glass-a', '#4fb3b5', '#0c555c', true)}
        {fade('glass-b', '#7fd0d3', '#0b5f70', true)}
        {fade('wall', '#ffffff', '#e4efed')}
        {fade('sand', '#fff8ea', '#f0d9b5')}
      </defs>
    </svg>
  )
}

/** Horizontal strips of glass with mullions, one per floor. */
function Floors({ x, y, w, n, gap = 19, h = 11, bay = 15, glass = 'url(#glass-a)', r = 1 }: { x: number; y: number; w: number; n: number; gap?: number; h?: number; bay?: number; glass?: string; r?: number }) {
  const rows = steps(0, n, 1).map((i) => y + i * gap)
  return (
    <>
      {rows.map((top) => <rect key={top} x={x} y={top} width={w} height={h} rx={r} fill={glass} />)}
      <path d={rows.flatMap((top) => steps(x + bay, x + w - 4, bay).map((v) => `M${v} ${top}v${h}`)).join('')} stroke="#fff" strokeOpacity=".55" strokeWidth="1.2" />
    </>
  )
}

const Cross = ({ x, y, s = 26 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s / 26})`}>
    <rect width="26" height="26" rx="6" fill="#ff6b4a" />
    <path d="M13 6.500v13M6.500 13h13" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
  </g>
)

const Tree = ({ x, s = 1 }: { x: number; s?: number }) => (
  <g transform={`translate(${x} ${GROUND}) scale(${s})`}>
    <path d="M0 0v-24" stroke="#6b5a4a" strokeWidth="4" />
    <ellipse cy="-36" rx="17" ry="22" fill="#2f8f7a" />
    <path d="M0-58a17 22 0 0 1 0 44c7-12 7-32 0-44z" fill="#1f6f62" />
  </g>
)

const Palm = ({ x, s = 1 }: { x: number; s?: number }) => (
  <g transform={`translate(${x} ${GROUND}) scale(${s})`} fill="none" strokeLinecap="round">
    <path d="M0 0c3-26 1-46-4-70" stroke="#9a6d45" strokeWidth="6" />
    <path d="M-4-70c-10-14-24-14-34-2M-4-70c-16-4-26 6-28 20M-4-70c10-14 24-14 34-2M-4-70c16-4 26 6 28 20M-4-70c-2-14 4-22 12-26" stroke="#2d7d62" strokeWidth="6" />
  </g>
)

const Clouds = () => (
  <g fill="#fff" opacity=".75">
    <path d="M58 74a13 13 0 0 1 13-13 20 20 0 0 1 37-3 15 15 0 0 1 21 16z" />
    <path d="M498 104a10 10 0 0 1 10-10 15 15 0 0 1 28-2 12 12 0 0 1 16 12z" />
  </g>
)

const Street = ({ lawn = '#8cc9b2', road = '#33585b' }: { lawn?: string; road?: string }) => (
  <>
    <rect y={GROUND} width="600" height="14" fill={lawn} />
    <rect y={GROUND + 12} width="600" height="28" fill={road} />
    <path d="M12 278h576" stroke="#fff" strokeOpacity=".6" strokeWidth="2" strokeDasharray="22 16" />
  </>
)

/** Main entrance: glass doors under a coral canopy. */
const Entrance = ({ x, w = 70 }: { x: number; w?: number }) => (
  <>
    <rect x={x} y="222" width={w} height="30" fill="#073f44" />
    <path d={`M${x + w / 2} 222v30M${x + w / 4} 222v30M${x + (w * 3) / 4} 222v30`} stroke="#8fd0d2" strokeWidth="1.500" />
    <path d={`M${x - 12} 214h${w + 24}l-6 9h${-w - 12}z`} fill="#ff6b4a" />
    <path d={`M${x - 6} 222v30M${x + w + 6} 222v30`} stroke="#d9e8e6" strokeWidth="3" />
  </>
)

const Ambulance = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 250)`}>
    <path d="M0 0h36v18H0zM36 5h9l7 7v6H36z" fill="#fff" />
    <path d="M38 7h6l5 5H38z" fill="#0c555c" />
    <path d="M0 12h52" stroke="#ff6b4a" strokeWidth="2.500" />
    <path d="M16 2.500v7M12.500 6h7" stroke="#ff6b4a" strokeWidth="2.500" />
    <circle cx="11" cy="18" r="4.500" fill="#0b2c2f" /><circle cx="41" cy="18" r="4.500" fill="#0b2c2f" />
  </g>
)

/** The buildings alone, standing on y = 252, without sky or street. */
const buildings: Record<SceneName, ReactNode> = {
  // Large twin-tower hospital, second tower still being built
  towers: (
    <>
      <path d="M504 252V36M512 252V36M504 60l8-12M504 84l8-12M504 108l8-12M504 132l8-12M504 156l8-12M504 180l8-12" stroke="#ff6b4a" strokeWidth="2.500" />
      <path d="M352 38h224M352 38l156-22 68 22M392 38v32" fill="none" stroke="#ff6b4a" strokeWidth="2.500" />
      <rect x="560" y="38" width="16" height="14" fill="#05363a" />
      <path d="M384 70h16v7h-16z" fill="#05363a" />
      <path d="M364 252V96M394 252V96M424 252V96M454 252V96M352 96h114M352 116h114M352 136h114" stroke="#6f9b9b" strokeWidth="5" />
      <rect x="350" y="152" width="118" height="100" fill="url(#wall)" /><path d="M468 152l22 9v91h-22z" fill="#b4cfcd" />
      <Floors x={358} y={161} w={102} n={3} />
      <rect x="146" y="44" width="166" height="208" fill="url(#wall)" /><path d="M312 44l32 13v195h-32z" fill="#b4cfcd" />
      <path d="M196 44V32h66v12z" fill="#cfe2e0" />
      <Floors x={156} y={82} w={146} n={7} />
      <path d="M319 88l18 5M319 107l18 5M319 126l18 5M319 145l18 5M319 164l18 5M319 183l18 5" stroke="#3b8287" strokeWidth="9" />
      <Cross x={156} y={51} s={24} />
      <rect x="112" y="206" width="372" height="46" fill="#fff" /><path d="M112 206h372v5H112z" fill="#c4dad8" />
      <Floors x={122} y={222} w={96} n={1} h={22} gap={30} bay={16} /><Floors x={330} y={222} w={144} n={1} h={22} gap={30} bay={16} />
      <Entrance x={238} />
      <Tree x={86} /><Tree x={56} s={0.75} /><Tree x={536} s={0.9} />
    </>
  ),
  // Low, wide hospital in Oman: sandstone, arches, mountains and palms
  desert: (
    <>
      <rect x="74" y="146" width="452" height="106" fill="url(#sand)" /><path d="M74 146h452v6H74z" fill="#dcbc90" />
      <rect x="222" y="98" width="156" height="154" fill="url(#sand)" /><path d="M222 98h156v6H222zM366 104h12v148h-12z" fill="#dcbc90" />
      <Floors x={234} y={140} w={124} n={3} gap={22} h={12} bay={15.5} glass="url(#glass-b)" />
      <Cross x={287} y={109} s={24} />
      {[88, 121, 154, 187, 391, 424, 457, 490].map((x) => (
        <g key={x}>
          <rect x={x} y="162" width="22" height="24" rx="2" fill="url(#glass-b)" />
          <path d={`M${x} 252v-36a11 11 0 0 1 22 0v36z`} fill="#0c555c" />
          <path d={`M${x + 11} 206v46`} stroke="#f0d9b5" strokeWidth="1.500" />
        </g>
      ))}
      <Entrance x={265} />
      <Palm x={52} /><Palm x={22} s={0.75} /><Palm x={552} s={1.05} /><Palm x={584} s={0.7} />
    </>
  ),
  // Mother and child hospital: rounded, colourful and green
  family: (
    <>
      <path d="M404 252V122h74a26 26 0 0 1 26 26v104z" fill="#d3e5e3" />
      <Floors x={420} y={142} w={72} n={4} gap={24} h={13} bay={14.5} r={4} />
      <path d="M126 252V104a48 48 0 0 1 48-48h206a36 36 0 0 1 36 36v160z" fill="url(#wall)" />
      <path d="M386 56.500A36 36 0 0 1 416 92v160h-24z" fill="#c3dad8" />
      <Floors x={142} y={98} w={236} n={5} gap={24} h={14} bay={19.700} r={7} />
      <g stroke="#fff" strokeWidth="1.200">
        {[[181, 98, '#ffc56b'], [300, 98, '#ff8a6e'], [240, 122, '#ff8a6e'], [339, 122, '#ffc56b'], [162, 146, '#ff8a6e'], [280, 146, '#ffc56b'], [221, 170, '#ffc56b'], [319, 170, '#ff8a6e'], [181, 194, '#ff8a6e'], [339, 194, '#ffc56b']].map(([x, y, c]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="19.700" height="14" fill={c as string} />
        ))}
      </g>
      <Cross x={172} y={65} s={24} />
      <Entrance x={226} w={80} />
      <Tree x={98} s={1.15} /><Tree x={62} s={0.85} /><Tree x={150} s={0.55} /><Tree x={378} s={0.6} /><Tree x={528} s={1.1} /><Tree x={564} s={0.8} />
    </>
  ),
  // Compact oncology block: glass box with vertical fins at dusk
  glass: (
    <>
      <rect x="372" y="176" width="116" height="76" fill="#eef5f3" /><path d="M372 176h116v5H372z" fill="#b4cfcd" />
      <Floors x={392} y={192} w={86} n={2} gap={26} h={15} bay={14.300} />
      <path d="M352 92l34 13v147h-34z" fill="#073f44" />
      <path d="M359 118l20 6M359 146l20 5M359 174l20 4M359 202l20 3" stroke="#2f7f86" strokeWidth="10" />
      <rect x="178" y="92" width="174" height="160" fill="url(#glass-b)" />
      <path d="M178 208l110-116h44L178 252z" fill="#fff" opacity=".16" />
      <path d="M178 132h174M178 172h174M178 212h174" stroke="#e8f5f3" strokeWidth="3.500" />
      <g fill="#ffdf9e">{[[195, 135], [257, 135], [320, 95], [210, 175], [289, 175], [320, 175]].map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="15" height="35" opacity=".85" />)}</g>
      <path d={steps(178, 353, 15.8).map((x) => `M${x} 92v120`).join('')} stroke="#fff" strokeWidth="2.500" />
      <path d="M170 82h190l28 13v10l-36-13H170z" fill="#fff" />
      <Cross x={190} y={50} s={30} />
      <path d="M196 80v4M214 80v4" stroke="#fff" strokeWidth="3" />
      <Entrance x={230} />
      <Tree x={138} s={1.05} /><Tree x={104} s={0.75} /><Tree x={516} s={0.95} />
    </>
  ),
}

const scenes: Record<SceneName, ReactNode> = {
  towers: (
    <>
      <rect width="600" height="290" fill="url(#sky-day)" />
      <Clouds />
      <path d="M0 252v-62h44v-26h40v40h40v48zM470 252v-70h38v22h34v-46h36v30h22v64z" fill="#b5dedb" />
      {buildings.towers}
      <Street /><Ambulance x={400} />
    </>
  ),
  desert: (
    <>
      <rect width="600" height="290" fill="url(#sky-sand)" />
      <circle cx="470" cy="72" r="30" fill="#fffaf0" opacity=".9" />
      <path d="M0 206l70-62 48 34 78-78 74 66 58-40 82 62 70-50 120 76v38H0z" fill="#e2a47c" opacity=".65" />
      <path d="M0 226l92-42 82 32 96-46 120 48 92-36 118 40v30H0z" fill="#cf8b66" opacity=".6" />
      {buildings.desert}
      <Street lawn="#e3bd8c" road="#6d5a4c" /><Ambulance x={132} />
    </>
  ),
  family: (
    <>
      <rect width="600" height="290" fill="url(#sky-soft)" />
      <Clouds />
      <path d="M0 252v-30q60-40 130-14t150-10 170 0 150-4v58z" fill="#b7dfc6" />
      {buildings.family}
      <Street /><Ambulance x={440} />
    </>
  ),
  glass: (
    <>
      <rect width="600" height="290" fill="url(#sky-dusk)" />
      <path d="M0 252v-50h50v-30h46v44h36v36zM456 252v-62h40v24h40v-54h34v34h30v58z" fill="#5f97a0" opacity=".55" />
      {buildings.glass}
      <Street lawn="#6fae9d" /><Ambulance x={56} />
    </>
  ),
}

/** All four hospitals on one street, for the end of the page. */
export function HospitalStreet() {
  const place = (name: SceneName, x: number, s: number) => <g transform={`translate(${x} ${262 - GROUND * s}) scale(${s})`}>{buildings[name]}</g>
  return (
    <svg className="street" viewBox="0 0 1600 290" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Illustration of the four hospitals side by side on one street at dusk">
      <path d="M0 262v-70h70v-34h60v52h90v-84h54v40h70v-66h60v80h110v-50h70v70h330v-96h60v42h80v-70h56v90h100v-44h70v64h90v-88h56v60h94v104z" fill="#0f5b60" opacity=".55" />
      {place('desert', -140, 0.7)}
      {place('glass', 205, 0.72)}
      {place('family', 1012, 0.76)}
      {place('towers', 521, 0.9)}
      <g transform="translate(0 10)"><Tree x={1478} s={0.9} /><Tree x={1520} s={0.7} /><Tree x={1562} s={0.95} /></g>
      <rect y="262" width="1600" height="6" fill="#4f9d8c" />
      <rect y="268" width="1600" height="22" fill="#0b454a" />
      <path d="M10 279h1590" stroke="#fff" strokeOpacity=".45" strokeWidth="2" strokeDasharray="24 18" />
      <g className="drive"><Ambulance x={0} /></g>
    </svg>
  )
}

export default function HospitalScene({ name, label }: { name: SceneName; label: string }) {
  return <svg className="scene" viewBox="0 0 600 290" preserveAspectRatio="xMidYMax slice" role="img" aria-label={`Illustration for ${label}`}>{scenes[name]}</svg>
}
