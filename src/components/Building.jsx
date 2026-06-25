const phases = [
  {
    label: 'Now',
    when: 'Founding · this year',
    highlight: true,
    items: [
      'Securing official recognition under the College of Computer Studies',
      'Forming the founding team — board, committee leads, and first members',
      'Setting our foundations: constitution, by-laws, and how we operate',
      'Running first sessions: Intro to Cloud Computing, Git & GitHub, and Emerging Tech talks',
    ],
  },
  {
    label: 'Next',
    when: 'The year ahead',
    items: [
      'Regular workshops, study groups, and speaker nights',
      'An opportunity hub for certifications, scholarships, competitions, and internships',
      'Hands-on Build Nights, community projects, and student showcases',
      'Growing our partner network so opportunities keep flowing in',
    ],
  },
  {
    label: 'The vision',
    when: 'Where this is headed',
    items: [
      'The place every CCS student knows to go — to learn, build, find mentors, and belong',
      'A recognized student tech community across the Bicol region',
      'A sustainable institution that outlasts any single batch of leaders',
    ],
  },
]

function PhaseAccent() {
  return (
    <svg width="36" height="12" viewBox="0 0 36 12" aria-hidden="true" className="overflow-visible">
      <line x1="6" y1="6" x2="34" y2="6" stroke="#F5C344" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="4" cy="6" r="4" fill="#F5C344" />
    </svg>
  )
}

export default function Building() {
  return (
    <section id="building" className="scroll-mt-16 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-access-gold">
          What we’re building
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight text-white md:text-5xl">
          We’re building this in the open — one milestone at a time.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
          ACCESS is brand new. Here’s exactly where we are, what comes next, and where this is all
          heading.
        </p>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {phases.map((p) => (
            <div
              key={p.label}
              className={`rounded-2xl border p-6 ${
                p.highlight
                  ? 'border-access-gold/30 bg-access-gold/[0.04]'
                  : 'border-white/10 bg-white/[0.03]'
              }`}
            >
              <PhaseAccent />
              <h3 className="mt-4 font-display text-xl font-bold text-white">{p.label}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-access-gold">
                {p.when}
              </p>
              <ul className="mt-5 space-y-3">
                {p.items.map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-access-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-slate-500">Founding year · AY 2026–2027</p>
      </div>
    </section>
  )
}
