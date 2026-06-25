import { SITE } from '../config.js'

export default function Join() {
  return (
    <section id="join" className="scroll-mt-16 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-access-gold">Join</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight text-white md:text-5xl">
          Be part of the founding batch.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
          ACCESS is recruiting its first members now. Get in early and help shape what this becomes.
        </p>

        <div className="mt-10 grid max-w-3xl gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-access-gold">
              Membership
            </p>
            <h3 className="mt-2 font-display text-lg font-bold text-white">Open to CCS students</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              As a co-curricular org, ACCESS membership is for College of Computer Studies students —
              where you can lead committees, run projects, and grow as a builder.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-access-gold">
              Programs &amp; events
            </p>
            <h3 className="mt-2 font-display text-lg font-bold text-white">Open to every Atenean</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Our workshops, talks, and build nights welcome students from all colleges and
              disciplines. Tech is for everyone, wherever you study.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={SITE.facebook}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-access-cyan px-6 py-3 text-center text-sm font-semibold text-access-deep transition-transform hover:scale-[1.03]"
          >
            Follow for recruitment updates
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-white/5"
          >
            Email us
          </a>
        </div>
      </div>
    </section>
  )
}
