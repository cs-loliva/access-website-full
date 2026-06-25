import { SITE } from '../config.js'

const FacebookGlyph = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    <path d="M13.5 21v-7.3h2.45l.37-2.85H13.5V9.04c0-.82.23-1.38 1.4-1.38h1.5V5.11c-.26-.03-1.15-.11-2.18-.11-2.16 0-3.64 1.32-3.64 3.74v2.08H8.13v2.85h2.45V21h2.92Z" />
  </svg>
)

const GitBranchGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <line x1="6" y1="3" x2="6" y2="15" />
    <circle cx="18" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M18 9a9 9 0 0 1-9 9" />
  </svg>
)

const ArrowGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
)

const channels = [
  { name: 'Facebook', handle: '@ACCESSAteneo', href: SITE.facebook, icon: <FacebookGlyph /> },
  { name: 'GitHub', handle: 'access-adnu', href: SITE.github, icon: <GitBranchGlyph /> },
]

export default function Follow() {
  return (
    <section id="follow" className="scroll-mt-16 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-access-gold">
          Stay in the loop
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight text-white md:text-5xl">
          Don’t miss what’s next.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
          We post opportunities, events, and recruitment news as they happen. Follow along to be first
          to know.
        </p>

        <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
          {channels.map((c) => (
            <a
              key={c.name}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-access-cyan/40"
            >
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-white/5 text-access-sky">
                {c.icon}
              </span>
              <span className="flex-1">
                <span className="block font-display font-bold text-white">{c.name}</span>
                <span className="block text-sm text-slate-400">{c.handle}</span>
              </span>
              <span className="text-slate-500 transition-colors group-hover:text-access-cyan">
                <ArrowGlyph />
              </span>
            </a>
          ))}
        </div>

        <p className="mt-6 text-sm text-slate-500">
          More channels — LinkedIn, Instagram, and a Discord community — coming soon.
        </p>
      </div>
    </section>
  )
}
