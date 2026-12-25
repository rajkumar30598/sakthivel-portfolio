import type { ReactNode } from 'react'

export type ServiceArtName = 'tender' | 'design' | 'plan' | 'quality' | 'cost' | 'handover'

const DEEP = '#0b5f63', TEAL = '#2b9a93', PALE = '#b9dcd7', CORAL = '#ff6b4a', GOLD = '#ffcf7a'
const Tick = ({ x, y, r = 9, fill = TEAL }: { x: number; y: number; r?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 9})`}><circle r="9" fill={fill} /><path d="M-4 .5l3 3 5.500-6.500" fill="none" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" /></g>
)

const art: Record<ServiceArtName, ReactNode> = {
  // Three bids, one selected
  tender: (
    <>
      <g transform="rotate(-9 92 90)"><rect x="56" y="38" width="76" height="100" rx="6" fill="#fff" /><path d="M68 58h40M68 72h52M68 86h46M68 100h52" stroke={PALE} strokeWidth="5" strokeLinecap="round" /></g>
      <g transform="rotate(9 228 90)"><rect x="188" y="38" width="76" height="100" rx="6" fill="#fff" /><path d="M200 58h40M200 72h52M200 86h46M200 100h52" stroke={PALE} strokeWidth="5" strokeLinecap="round" /></g>
      <rect x="112" y="20" width="96" height="124" rx="7" fill="#fff" /><path d="M112 27a7 7 0 0 1 7-7h82a7 7 0 0 1 7 7v15h-96z" fill={DEEP} />
      <path d="M124 58h34M124 74h42M124 90h30M124 106h38" stroke={PALE} strokeWidth="6" strokeLinecap="round" />
      <path d="M180 58h16M176 74h20M182 90h14M174 106h22" stroke={TEAL} strokeWidth="6" strokeLinecap="round" />
      <Tick x={204} y={126} r={17} fill={CORAL} />
    </>
  ),
  // Architectural, structural and MEP layers over each other
  design: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M160 76l92 32-92 32-92-32z" fill={DEEP} /><path d="M114 108l46-16 46 16-46 16zM137 100l46 16M183 100l-46 16" fill="none" stroke="#6fc3bd" strokeWidth="2.500" />
      <path d="M160 47l92 32-92 32-92-32z" fill={TEAL} opacity=".93" /><path d="M98 79h34l14 10h50l14-10h14M160 58v14" fill="none" stroke={GOLD} strokeWidth="3.500" />
      <path d="M160 16l92 32-92 32-92-32z" fill="#fff" opacity=".96" /><path d="M106 48l54-19 54 19-54 19zM133 38.500l54 19M160 48l27-9.500" fill="none" stroke={DEEP} strokeWidth="2.500" />
      <circle cx="252" cy="48" r="5" fill={CORAL} /><circle cx="252" cy="79" r="5" fill={CORAL} /><circle cx="252" cy="108" r="5" fill={CORAL} /><path d="M252 48v60" stroke={CORAL} strokeWidth="2" strokeDasharray="4 4" />
    </g>
  ),
  // Programme with today's line
  plan: (
    <>
      <rect x="46" y="22" width="228" height="118" rx="8" fill="#fff" /><path d="M46 30a8 8 0 0 1 8-8h212a8 8 0 0 1 8 8v12H46z" fill={DEEP} />
      <path d="M103 42v98M160 42v98M217 42v98" stroke="#e2efed" strokeWidth="2" />
      <g strokeWidth="11" strokeLinecap="round"><path d="M64 60h44" stroke={DEEP} /><path d="M96 81h62" stroke={TEAL} /><path d="M140 102h40" stroke={TEAL} /><path d="M180 102h30" stroke={PALE} /><path d="M206 123h48" stroke={GOLD} /></g>
      <path d="M180 32v108" stroke={CORAL} strokeWidth="3" /><circle cx="180" cy="32" r="6" fill={CORAL} />
    </>
  ),
  // Inspection checklist and hard hat
  quality: (
    <>
      <rect x="92" y="22" width="104" height="122" rx="9" fill={DEEP} /><rect x="101" y="35" width="86" height="100" rx="4" fill="#fff" /><rect x="124" y="14" width="40" height="17" rx="6" fill={GOLD} />
      {[56, 81, 106].map((y) => <Tick key={y} x={116} y={y} r={8} />)}
      <path d="M133 56h42M133 81h34M133 106h38" stroke={PALE} strokeWidth="6" strokeLinecap="round" />
      <path d="M182 128a34 32 0 0 1 68 0z" fill={CORAL} /><path d="M207 98a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v20h-18z" fill="#ff8f75" /><path d="M175 130h82" stroke="#c9431f" strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  // Certified bill beside a falling cost line
  cost: (
    <>
      <path d="M62 20h88v120l-11-8-11 8-11-8-11 8-11-8-11 8-11-8-11 8z" fill="#fff" />
      <path d="M76 42h34M76 60h44M76 78h28M76 96h40" stroke={PALE} strokeWidth="6" strokeLinecap="round" /><path d="M126 42h12M130 60h8M122 78h16M130 96h8" stroke={DEEP} strokeWidth="6" strokeLinecap="round" />
      <path d="M176 136V56h20v80zM206 136V74h20v62zM236 136V92h20v44z" fill={TEAL} /><path d="M236 136V92h20v44z" fill={DEEP} />
      <path d="M180 38l32 18 34 20" fill="none" stroke={CORAL} strokeWidth="4" strokeLinecap="round" /><path d="M247 64v13h-13" fill="none" stroke={CORAL} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="150" cy="118" r="20" fill={GOLD} /><path d="M142 109h16M142 116h16M142 109h5a7 7 0 0 1 0 14h-4l12 7" fill="none" stroke={DEEP} strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // Finished building and its key
  handover: (
    <>
      <path d="M84 140V42h78v98z" fill="#fff" /><path d="M162 42l16 8v90h-16z" fill={PALE} /><path d="M80 36h86v7H80z" fill={CORAL} />
      {[54, 74, 94].map((y) => <g key={y}>{[94, 110, 126, 142].map((x, i) => <rect key={x} x={x} y={y} width="11" height="12" fill={(i + y / 2) % 3 === 0 ? TEAL : GOLD} />)}</g>)}
      <path d="M110 140v-24h26v24z" fill={DEEP} /><path d="M56 140h208" stroke={DEEP} strokeWidth="5" strokeLinecap="round" />
      <g fill="none" stroke={CORAL} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"><circle cx="216" cy="62" r="17" /><path d="M216 80v44M216 122h15M216 105h11" /></g>
    </>
  ),
}

export default function ServiceArt({ name }: { name: ServiceArtName }) {
  return <svg className="art" viewBox="0 0 320 160" aria-hidden="true">{art[name]}</svg>
}
