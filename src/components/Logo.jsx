import { useId } from 'react'

/**
 * The ACCESS cloud mark (revised Concept C).
 * - The cloud uses the brand Cloud Horizon gradient (#3A6CF4 -> #AFCBF6).
 * - The gold circuit radiates from a central node and weaves through the cloud.
 * - Pass circuit={false} for the simplified favicon-style mark (used at tiny sizes).
 */
export function Mark({ className = '', circuit = true }) {
  const raw = useId()
  const gid = `cloud-${raw.replace(/:/g, '')}`
  return (
    <svg
      viewBox="0 0 256 192"
      className={className}
      role="img"
      aria-label="ACCESS cloud mark"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1="54" y1="60" x2="202" y2="150">
          <stop offset="0" stopColor="#3A6CF4" />
          <stop offset="1" stopColor="#AFCBF6" />
        </linearGradient>
      </defs>
      <g fill={`url(#${gid})`}>
        <circle cx="128" cy="100" r="46" />
        <circle cx="86" cy="120" r="34" />
        <circle cx="170" cy="120" r="34" />
        <circle cx="106" cy="84" r="30" />
        <circle cx="150" cy="86" r="28" />
        <rect x="58" y="116" width="140" height="34" rx="17" />
      </g>
      {circuit && (
        <>
          <g
            fill="none"
            stroke="#F5C344"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M66 104 H190" />
            <path d="M100 104 V82" />
            <path d="M156 104 V78 H172" />
            <path d="M84 104 V128 H72" />
            <path d="M140 104 V130" />
          </g>
          <g fill="#F5C344">
            <circle cx="100" cy="82" r="5" />
            <circle cx="172" cy="78" r="5" />
            <circle cx="72" cy="128" r="5" />
            <circle cx="140" cy="130" r="5" />
            <circle cx="66" cy="104" r="4.5" />
            <circle cx="190" cy="104" r="4.5" />
          </g>
        </>
      )}
    </svg>
  )
}

/**
 * Logo lockups.
 * - default: horizontal (mark + wordmark) for the nav and footer.
 * - stacked: centered mark + wordmark + full name, for hero / formal use.
 */
export function Logo({ stacked = false, className = '' }) {
  if (stacked) {
    return (
      <div className={`flex flex-col items-center gap-3 ${className}`}>
        <Mark className="w-16" />
        <div className="wordmark font-display text-4xl font-black leading-none tracking-wide">
          ACCESS
        </div>
        <div className="max-w-[230px] text-center font-display text-[10px] font-semibold tracking-wider text-access-sky">
          Ateneo Cloud Computing &amp; Emerging Systems Society
        </div>
      </div>
    )
  }
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <Mark className="w-9" circuit={false} />
      <span className="wordmark font-display text-2xl font-black leading-none tracking-wide">
        ACCESS
      </span>
    </div>
  )
}
