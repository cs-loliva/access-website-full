# ACCESS — Website

Marketing & opportunity-hub site for **ACCESS** (Ateneo Cloud Computing & Emerging Systems Society),
a student-led technology organization under the College of Computer Studies, Ateneo de Naga University.

> Talent is universal. Opportunity is not.

Built with **Vite + React + Tailwind CSS**. Designed as a single scrolling page, with each
section as its own component so individual sections can graduate to standalone pages later.

---

## Run locally

You need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually http://localhost:5173).

```bash
npm run build      # production build into /dist
npm run preview    # preview the production build locally
```

---

## Deploy (Vercel)

1. Push this folder to a GitHub repo (ideally under an `access-adnu` GitHub Organization), e.g. `access-website`.
2. In Vercel, **Add New → Project → Import** that repo.
3. Vercel auto-detects Vite. Defaults are correct:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy. Every push to the main branch redeploys automatically.
5. Add a custom domain later under the project's **Domains** settings.

Cloudflare Pages works the same way if you prefer it.

---

## Project structure

```
access-website/
├─ public/
│  └─ favicon.svg          # simplified ACCESS cloud mark
├─ src/
│  ├─ components/
│  │  └─ Logo.jsx          # <Mark /> (cloud + circuit) and <Logo /> lockups
│  ├─ App.jsx              # nav, hero, section stubs, footer
│  ├─ main.jsx             # React entry
│  └─ index.css            # Tailwind layers + brand tokens + .wordmark
├─ index.html              # fonts (Montserrat + Open Sans), SEO meta
├─ tailwind.config.js      # brand colors + typefaces
└─ .env.example            # where contact-form secrets go (later)
```

## Build status — sections

All sections are built:

- [x] Project scaffold + design system (brand colors, fonts)
- [x] Navigation + Footer
- [x] Hero
- [x] About / Mission
- [x] What we're building (Now → Next → Vision, AY 2026–2027)
- [x] For students (five pillars)
- [x] Our network (affiliations & ambassadorships, with status)
- [x] Follow along (socials)
- [x] Join (membership + open programs)
- [x] Partner with us (contact form)

## Contact form setup

The Partner form posts to [Web3Forms](https://web3forms.com). To switch it on:

1. Create a free Web3Forms access key (the only field is your email).
2. Put it in `.env` as `VITE_WEB3FORMS_ACCESS_KEY=your-key`, and add the same variable in your Vercel project settings.
3. Submissions then arrive in the inbox tied to that key.

Edit shared details (email, social links) in `src/config.js`.

## Brand tokens

| Token | Hex | Use |
| --- | --- | --- |
| `access-deep` | `#01003A` | Dominant background |
| `access-ateneo` | `#002F6C` | Heritage / secondary |
| `access-gold` | `#F5C344` | Accent (sparing) |
| `access-blue` → `access-sky` | `#3A6CF4` → `#AFCBF6` | Cloud Horizon gradient (the mark) |
| `access-cyan` → `access-cyanlite` | `#1FA0FF` → `#B6E6FF` | Brighter-cyan wordmark |

Typefaces: **Montserrat** (display/headings), **Open Sans** (body).
