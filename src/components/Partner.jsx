import { useState } from 'react'
import { SITE } from '../config.js'

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

const ways = [
  'Host a workshop or talk',
  'Sponsor an event or hackathon',
  'Offer internships, certifications, or scholarships',
  'Mentor our students',
]

const inputClass =
  'w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-access-cyan focus:ring-1 focus:ring-access-cyan'

export default function Partner() {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('submitting')
    const form = e.currentTarget
    const payload = {
      access_key: ACCESS_KEY,
      subject: 'New partner inquiry — ACCESS website',
      from_name: form.name.value,
      name: form.name.value,
      email: form.email.value,
      organization: form.organization.value,
      message: form.message.value,
      botcheck: form.botcheck.checked,
    }
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="partner" className="scroll-mt-16 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-access-gold">
              Partner with us
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white md:text-5xl">
              Let’s create opportunities together.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-slate-300 md:text-lg">
              Whether you’re a company, community, school, or mentor, partnering with ACCESS connects
              you to motivated CCS students — and helps us bring more learning, events, and
              opportunities to campus.
            </p>
            <ul className="mt-8 space-y-3">
              {ways.map((w) => (
                <li key={w} className="flex gap-3 text-sm text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-access-gold" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-slate-500">
              Prefer email? Reach us at{' '}
              <a href={`mailto:${SITE.email}`} className="text-access-sky hover:underline">
                {SITE.email}
              </a>
              .
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
            {status === 'success' ? (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">Message sent</h3>
                <p className="mt-2 text-sm text-slate-400">
                  Thanks for reaching out — we’ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: 'none' }}
                  tabIndex="-1"
                  autoComplete="off"
                />
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Name
                  </label>
                  <input id="name" name="name" type="text" required placeholder="Your name" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Email
                  </label>
                  <input id="email" name="email" type="email" required placeholder="you@example.com" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="organization" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Organization <span className="text-slate-500">(optional)</span>
                  </label>
                  <input id="organization" name="organization" type="text" placeholder="Company, community, or school" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Message
                  </label>
                  <textarea id="message" name="message" required rows="4" placeholder="How would you like to partner with ACCESS?" className={inputClass} />
                </div>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full rounded-full bg-access-cyan px-6 py-3 text-sm font-semibold text-access-deep transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'submitting' ? 'Sending…' : 'Send message'}
                </button>
                {status === 'error' && (
                  <p className="text-sm text-red-400">
                    Something went wrong. Please try again, or email us directly.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
