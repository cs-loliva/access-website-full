import Loader from './components/Loader.jsx'
import { Mark, Logo } from './components/Logo.jsx'
import About from './components/About.jsx'
import Building from './components/Building.jsx'
import Pillars from './components/Pillars.jsx'
import Network from './components/Network.jsx'
import Follow from './components/Follow.jsx'
import Join from './components/Join.jsx'
import Partner from './components/Partner.jsx'
import Footer from './components/Footer.jsx'

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'building', label: "What we're building" },
  { id: 'students', label: 'For students' },
  { id: 'network', label: 'Our network' },
  { id: 'join', label: 'Join' },
  { id: 'partner', label: 'Partner' },
]

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-access-deep/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" aria-label="ACCESS home" className="shrink-0">
          <Logo />
        </a>
        <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="transition-colors hover:text-white">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#join"
          className="rounded-full border border-access-gold/60 px-4 py-1.5 text-sm font-medium text-access-gold transition-colors hover:bg-access-gold hover:text-access-deep"
        >
          Join
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-[-12%] h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-access-blue/20 blur-[130px]" />
      </div>
      <div className="relative mx-auto max-w-4xl px-5 pb-28 pt-24 text-center md:pb-36 md:pt-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-access-gold/40 bg-access-gold/5 px-3 py-1 text-xs font-medium tracking-wide text-access-gold">
          <span className="h-1.5 w-1.5 rounded-full bg-access-gold" />
          Founding · 2026
        </span>

        <div className="mt-8 flex justify-center">
          <Mark className="w-20" />
        </div>
        <h1 className="wordmark mt-6 font-display text-6xl font-black tracking-wide md:text-7xl">
          ACCESS
        </h1>
        <p className="mt-3 font-display text-sm font-semibold tracking-[0.18em] text-access-sky md:text-base">
          ATENEO CLOUD COMPUTING &amp; EMERGING SYSTEMS SOCIETY
        </p>

        <p className="mx-auto mt-10 max-w-2xl text-2xl font-medium leading-snug text-white md:text-3xl">
          Talent is universal.
          <br className="hidden sm:block" /> Opportunity is not.
        </p>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300">
          We're building a student-led ecosystem at Ateneo de Naga University that connects students
          to cloud, AI, and emerging-tech opportunities — with learning open to every Atenean.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#building"
            className="rounded-full bg-access-cyan px-6 py-3 text-sm font-semibold text-access-deep transition-transform hover:scale-[1.03]"
          >
            See what we're building
          </a>
          <a
            href="#partner"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
          >
            Partner with us
          </a>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <div className="aurora-bg" aria-hidden="true" />
      <div className="min-h-screen text-slate-200">
        <Loader />
        <Nav />
        <Hero />
        <About />
        <Building />
        <Pillars />
        <Network />
        <Follow />
        <Join />
        <Partner />
        <Footer />
      </div>
    </>
  )
}
