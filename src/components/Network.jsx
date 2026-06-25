const partners = [
  {
    name: 'Amazon Web Services',
    mono: 'AWS',
    status: 'active',
    note: 'Founder: AWSUG PH e:Novassador · SBGL — AWS Student Builder Group (ADNU)',
    blurb: 'Cloud certifications, AWS credits, study groups, and Student Builder Group programming and events.',
  },
  {
    name: 'Google Developer Groups',
    mono: 'GDG',
    status: 'active',
    note: 'Active member — GDG Manila',
    blurb: 'Developer meetups, Google tech (Android, Web, Cloud, AI), study jams, and a wider dev network.',
  },
  {
    name: 'Google Developer Groups on Campus',
    mono: 'GDGoC',
    status: 'progress',
    blurb: 'An official Google-backed campus chapter — workshops, the Solution Challenge, and resources.',
  },
  {
    name: 'Microsoft Learn Student Ambassadors',
    mono: 'MLSA',
    status: 'progress',
    blurb: 'Azure access, certification pathways, Microsoft Learn resources, and a global ambassador community.',
  },
  {
    name: 'Friends of Figma',
    mono: 'Figma',
    status: 'progress',
    blurb: 'Design community, Figma resources, and UI/UX workshops to build design skills.',
  },
  {
    name: 'Notion Campus Leaders',
    mono: 'Notion',
    status: 'progress',
    blurb: 'Free Notion for students, productivity systems, and a campus leader community.',
  },
]

function StatusBadge({ status }) {
  if (status === 'active') {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        Active
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-access-gold/30 bg-access-gold/10 px-2.5 py-1 text-[11px] font-semibold text-access-gold">
      <span className="h-1.5 w-1.5 rounded-full bg-access-gold" />
      In progress
    </span>
  )
}

export default function Network() {
  return (
    <section id="network" className="scroll-mt-16 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-access-gold">
          Our network
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight text-white md:text-5xl">
          We’re plugged into the programs that matter.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
          ACCESS is platform-neutral by design. We connect into the world’s biggest tech communities
          and ambassador programs, so their opportunities flow straight to ADNU students.
        </p>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((p) => (
            <div
              key={p.name}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-access-gold/30"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 min-w-[44px] items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 font-display text-sm font-bold text-access-sky">
                  {p.mono}
                </div>
                <StatusBadge status={p.status} />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-white">{p.name}</h3>
              {p.note && <p className="mt-1 text-[11.5px] leading-relaxed text-slate-500">{p.note}</p>}
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{p.blurb}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Active — live now
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-access-gold" />
            In progress — application underway
          </span>
        </div>
      </div>
    </section>
  )
}
