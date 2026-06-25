const icons = {
  education: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M2 8.5 L12 4 L22 8.5 L12 13 Z" />
      <path d="M6.5 10.6 V14.4 C6.5 16 17.5 16 17.5 14.4 V10.6" />
      <path d="M22 8.5 V13" />
    </svg>
  ),
  opportunity: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <circle cx="6.5" cy="12" r="3.2" />
      <path d="M9.7 12 H20" />
      <path d="M16 12 V15" />
      <path d="M19 12 V15" />
    </svg>
  ),
  community: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <circle cx="6" cy="9" r="2" />
      <circle cx="18" cy="9" r="2" />
      <circle cx="12" cy="18" r="2" />
      <path d="M7.6 10.2 L10.4 16.8" />
      <path d="M16.4 10.2 L13.6 16.8" />
      <path d="M8 9 H16" />
    </svg>
  ),
  innovation: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <circle cx="12" cy="9" r="5" />
      <path d="M9.5 15 H14.5" />
      <path d="M10 17.2 H14" />
    </svg>
  ),
  leadership: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M6 3 V21" />
      <path d="M6 4.5 L17.5 7.5 L6 11 Z" />
    </svg>
  ),
}

const pillars = [
  {
    key: 'education',
    title: 'Learn the skills that matter',
    desc: 'Accessible, hands-on learning in the technologies shaping the industry — built for beginners and the experienced alike.',
    tags: ['Cloud', 'AI', 'Software', 'Cybersecurity', 'Data', 'Emerging Systems'],
  },
  {
    key: 'opportunity',
    title: 'Find the doors others miss',
    desc: 'We surface and connect you to the programs that accelerate tech careers, so you never miss the door.',
    tags: ['Certifications', 'Scholarships', 'Internships', 'Ambassadorships', 'Competitions', 'Research'],
  },
  {
    key: 'community',
    title: 'Grow with people who get it',
    desc: 'A supportive network of peers and mentors who learn, build, and grow alongside you.',
    tags: ['Peer learning', 'Mentorship', 'Networking', 'Events'],
  },
  {
    key: 'innovation',
    title: 'Build real things',
    desc: 'Space to create, experiment, and ship — from your first project to a startup idea.',
    tags: ['Hackathons', 'Build Nights', 'Open source', 'Showcases'],
  },
  {
    key: 'leadership',
    title: 'Lead — and lift others',
    desc: 'Develop the leadership and people skills to lead teams and create opportunity for others.',
    tags: ['Officer roles', 'Project management', 'Public speaking', 'Community building'],
  },
]

export default function Pillars() {
  return (
    <section id="students" className="scroll-mt-16 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-access-gold">
          For students
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight text-white md:text-5xl">
          Five ways we help you grow.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
          Whatever your starting point, ACCESS gives you the education, opportunities, and community
          to go further in tech.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {pillars.map((p, i) => {
            const place =
              i === 3
                ? 'lg:col-span-2 lg:col-start-2 lg:row-start-2'
                : i === 4
                  ? 'lg:col-span-2 lg:col-start-4 lg:row-start-2'
                  : 'lg:col-span-2'
            return (
              <div
                key={p.key}
                className={`rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-access-gold/30 ${place}`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-access-sky">
                  {icons[p.key]}
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
