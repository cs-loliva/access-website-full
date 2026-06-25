import { useEffect, useState } from 'react'

/**
 * Full-screen loading splash.
 * The cloud assembles from its circles, the circuit bus + branches draw in,
 * nodes pop, and the wordmark rises — then the whole overlay fades out and unmounts.
 * Honors prefers-reduced-motion (see .acc-loader styles in index.css).
 */
export default function Loader() {
  const [phase, setPhase] = useState('show') // 'show' -> 'hide' -> 'gone'

  useEffect(() => {
    const fade = setTimeout(() => setPhase('hide'), 2200)
    const gone = setTimeout(() => setPhase('gone'), 2750)
    return () => {
      clearTimeout(fade)
      clearTimeout(gone)
    }
  }, [])

  if (phase === 'gone') return null

  return (
    <div
      className={`acc-loader ${phase === 'hide' ? 'acc-loader--hide' : ''}`}
      role="status"
      aria-label="Loading ACCESS"
    >
      <div className="acc-loader__inner">
        <svg viewBox="0 0 256 192" className="w-32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="accLoadGrad" gradientUnits="userSpaceOnUse" x1="54" y1="60" x2="202" y2="150">
              <stop offset="0" stopColor="#3A6CF4" />
              <stop offset="1" stopColor="#AFCBF6" />
            </linearGradient>
          </defs>
          <g fill="url(#accLoadGrad)">
            <rect className="acc-cpc" style={{ animationDelay: '0.04s' }} x="58" y="116" width="140" height="34" rx="17" />
            <circle className="acc-cpc" style={{ animationDelay: '0s' }} cx="128" cy="100" r="46" />
            <circle className="acc-cpc" style={{ animationDelay: '0.08s' }} cx="86" cy="120" r="34" />
            <circle className="acc-cpc" style={{ animationDelay: '0.12s' }} cx="170" cy="120" r="34" />
            <circle className="acc-cpc" style={{ animationDelay: '0.18s' }} cx="106" cy="84" r="30" />
            <circle className="acc-cpc" style={{ animationDelay: '0.22s' }} cx="150" cy="86" r="28" />
          </g>
          <g fill="none" stroke="#F5C344" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
            <path className="acc-trace" pathLength="1" style={{ animationDelay: '0.55s' }} d="M66 104 H190" />
            <path className="acc-trace" pathLength="1" style={{ animationDelay: '0.68s' }} d="M100 104 V82" />
            <path className="acc-trace" pathLength="1" style={{ animationDelay: '0.76s' }} d="M156 104 V78 H172" />
            <path className="acc-trace" pathLength="1" style={{ animationDelay: '0.84s' }} d="M84 104 V128 H72" />
            <path className="acc-trace" pathLength="1" style={{ animationDelay: '0.92s' }} d="M140 104 V130" />
          </g>
          <g fill="#F5C344">
            <circle className="acc-node" style={{ animationDelay: '0.72s' }} cx="66" cy="104" r="4.5" />
            <circle className="acc-node" style={{ animationDelay: '0.78s' }} cx="190" cy="104" r="4.5" />
            <circle className="acc-node" style={{ animationDelay: '0.92s' }} cx="100" cy="82" r="5" />
            <circle className="acc-node" style={{ animationDelay: '1s' }} cx="172" cy="78" r="5" />
            <circle className="acc-node" style={{ animationDelay: '1.08s' }} cx="72" cy="128" r="5" />
            <circle className="acc-node" style={{ animationDelay: '1.16s' }} cx="140" cy="130" r="5" />
          </g>
        </svg>
        <div className="acc-lwm wordmark font-display text-3xl font-black tracking-wide">ACCESS</div>
      </div>
    </div>
  )
}
