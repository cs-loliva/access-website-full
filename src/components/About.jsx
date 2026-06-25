const beliefs = [
  {
    n: '01',
    title: 'Opportunity should be accessible',
    body: 'Talent is everywhere. Access shouldn’t depend on your background, your devices, or who you already know.',
  },
  {
    n: '02',
    title: 'Learning should be practical',
    body: 'You learn by building. We favor hands-on workshops, projects, and real challenges over theory alone.',
  },
  {
    n: '03',
    title: 'Community accelerates growth',
    body: 'People move faster together. We build peer learning, mentorship, and networks that lift everyone.',
  },
  {
    n: '04',
    title: 'Technology should serve people',
    body: 'Tech isn’t the point. We use it to solve problems, expand access, and create real opportunity.',
  },
  {
    n: '05',
    title: 'Leadership is service',
    body: 'Leading here means creating chances for others — and building systems that outlast any one of us.',
  },
]

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-access-gold">
          Why ACCESS exists
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight text-white md:text-5xl">
          The opportunities already exist.{' '}
          <span className="text-access-sky">Access to them doesn’t.</span>
        </h2>

        <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-slate-300 md:text-lg">
          <p>
            Cloud computing, AI, hackathons, certifications, internships, ambassador programs — the
            tech world is full of open doors. But they’re scattered across platforms, hidden behind
            networks, and easy to miss. Students with the right mentors find them early. Just as many
            capable students never do.
          </p>
          <p>
            ACCESS is a student-led organization under the College of Computer Studies at Ateneo de
            Naga University, built to close that gap. We aren’t tied to one company or cloud — we’re a
            platform-neutral home where AWS, Microsoft, Google, open-source, and industry programs
            live side by side, so students benefit from all of them.
          </p>
          <p>
            Our mission is to democratize access to technology education, industry opportunities, and
            professional growth — through an inclusive community where students learn, build,
            collaborate, and lead.
          </p>
        </div>

        <p className="mt-8 max-w-2xl font-display text-lg font-medium leading-relaxed text-white md:text-xl">
          At its core, ACCESS isn’t about the cloud. It’s about people — the technology is just how we
          open the door.
        </p>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {beliefs.map((b) => (
            <div
              key={b.n}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-access-gold/30"
            >
              <span className="font-display text-sm font-bold tracking-widest text-access-gold">
                {b.n}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-white">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{b.body}</p>
            </div>
          ))}
        </div>

        <p className="mt-16 text-center font-display text-xl font-bold tracking-wide text-white md:text-2xl">
          Accessible<span className="text-access-gold">.</span> Practical
          <span className="text-access-gold">.</span> Collaborative
          <span className="text-access-gold">.</span>
        </p>
      </div>
    </section>
  )
}
