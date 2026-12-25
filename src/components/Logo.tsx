/** S4 monogram: the 4 ends in a medical plus and carries a gold-to-rose gradient. */
export default function Logo() {
  return (
    <svg className="mark" viewBox="2 3 64 36" aria-hidden="true" fill="none" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="s4-gradient" gradientUnits="userSpaceOnUse" x1="42" y1="10" x2="60" y2="38">
          <stop stopColor="#ffc56b" />
          <stop offset=".5" stopColor="#ff7550" />
          <stop offset="1" stopColor="#f0386b" />
        </linearGradient>
      </defs>
      <path d="M27 7H13a7 7 0 0 0 0 14h8a7 7 0 0 1 0 14H6" stroke="currentColor" />
      <path d="M50 7 38 26h24M53 18v17" stroke="url(#s4-gradient)" />
    </svg>
  )
}
