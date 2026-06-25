import { Logo } from './Logo.jsx'
import { SITE } from '../config.js'

const explore = [
  { id: 'about', label: 'About' },
  { id: 'building', label: 'What we’re building' },
  { id: 'students', label: 'For students' },
  { id: 'network', label: 'Our network' },
  { id: 'join', label: 'Join' },
  { id: 'partner', label: 'Partner' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              A student-led technology ecosystem at Ateneo de Naga University. Talent is universal.
              Opportunity is not.
            </p>
          </div>
          <div className="flex gap-12 sm:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Explore</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                {explore.map((e) => (
                  <li key={e.id}>
                    <a href={`#${e.id}`} className="transition-colors hover:text-white">
                      {e.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Connect</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>
                  <a href={SITE.facebook} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href={SITE.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-white">
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/5 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Founded by Lenard Amiel A. Oliva · College of Computer Studies, Ateneo de Naga University
          </p>
          <p>© {new Date().getFullYear()} ACCESS</p>
        </div>
      </div>
    </footer>
  )
}
