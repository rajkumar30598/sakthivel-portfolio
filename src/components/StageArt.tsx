import type { ReactNode } from 'react'

const rows = [34, 48, 62, 76]
const cols = [82, 95, 108]
const Windows = ({ lit }: { lit: number }) => (
  <>{rows.flatMap((y, r) => cols.map((x, c) => <rect key={`${x}-${y}`} x={x} y={y} width="9" height="8" fill={r * 3 + c < lit ? '#ffd88a' : '#0f6f76'} />))}</>
)
const Walls = () => (
  <><path d="M76 118V26h48v92z" fill="#f4fbfa" /><path d="M124 26l12 6v86h-12z" fill="#93bebb" /><path d="M44 118V92h112v26z" fill="#fff" /><path d="M156 92l10 5v21h-10z" fill="#93bebb" /><path d="M44 92h112v4H44z" fill="#c4dad8" /></>
)

/** The same building at each stage, from an empty plot to the finished hospital. */
const art: ReactNode[] = [
  <>
    <path d="M44 118V92h32V26h48v66h32v26" fill="none" stroke="#6fb3b0" strokeWidth="2" strokeDasharray="5 5" />
    <path d="M44 118v-12M156 118v-12M76 118v-12M124 118v-12" stroke="#ffb39f" strokeWidth="3.500" strokeLinecap="round" />
    <path d="M100 118V84" stroke="#dcebe8" strokeWidth="3" /><rect x="80" y="62" width="40" height="25" rx="3" fill="#ff6b4a" /><path d="M88 71h24M88 78h15" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
  </>,
  <>
    <path d="M44 118V92h32V26h48v66h32v26z" fill="#0f6268" />
    <path d="M44 118V92h32V26h48v66h32v26M76 92h48M76 42h48M76 58h48M76 74h48M92 26v66M108 26v66M70 92v26M130 92v26M92 118v-16h16v16" fill="none" stroke="#a9e3df" strokeWidth="1.800" />
    <path d="M62 26v66M58 26h8M58 92h8M44 16" stroke="#ffb39f" strokeWidth="1.800" /><path d="M76 16h48M76 12v8M124 12v8" stroke="#ffb39f" strokeWidth="1.800" />
  </>,
  <>
    <path d="M44 118V92h112v26z" fill="#f4fbfa" /><path d="M156 92l10 5v21h-10z" fill="#93bebb" /><path d="M76 92V64h48v28z" fill="#f4fbfa" />
    {[82, 95, 108].flatMap((x) => [70, 81].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="9" height="7" fill="#0f6f76" />))}
    <path d="M78 64V34M93 64V34M107 64V34M122 64V34M74 49h52M74 34h52" stroke="#9cc7c4" strokeWidth="3.500" />
    <path d="M176 118V14M96 14h92M176 6l-46 8M176 6l12 8M176 6v8" stroke="#ff7d5f" strokeWidth="2.600" fill="none" strokeLinecap="round" /><path d="M108 14v9" stroke="#dcebe8" strokeWidth="1.500" /><rect x="99" y="23" width="18" height="5" fill="#ffd88a" /><rect x="182" y="14" width="8" height="9" fill="#dcebe8" />
  </>,
  <>
    <Walls /><Windows lit={6} />
    <path d="M54 101h26v9H54zM122 101h26v9h-26z" fill="#0f6f76" /><path d="M88 118v-17h24v17z" fill="#0a4b52" />
    <circle cx="156" cy="42" r="17" fill="#ffd88a" /><path d="M159 31l-9 13h6l-2 10 9-13h-6z" fill="#0a4b52" />
  </>,
  <>
    <Walls /><Windows lit={12} /><path d="M72 21h56v6H72z" fill="#ff6b4a" />
    <path d="M54 101h26v9H54zM122 101h26v9h-26z" fill="#ffd88a" /><path d="M88 118v-16h24v16z" fill="#ffe3a6" /><path d="M83 97h34v5H83z" fill="#ff6b4a" />
    <path d="M26 118v-14M182 118v-12" stroke="#7a5c44" strokeWidth="3" /><ellipse cx="26" cy="94" rx="10" ry="14" fill="#35a285" /><ellipse cx="182" cy="97" rx="9" ry="13" fill="#35a285" />
  </>,
]

export default function StageArt({ stage }: { stage: number }) {
  return (
    <svg className="stage" viewBox="0 0 200 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M-200 118h600v12h-600z" fill="#2b8f7b" />
      {art[stage]}
    </svg>
  )
}
