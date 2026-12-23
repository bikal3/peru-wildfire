// components/Hero.tsx
import { SKILL_TAGS } from '@/lib/constants'

const NAV = [
  { href: '#map', label: 'Map' },
  { href: '#regions', label: 'Regions' },
  { href: '#protection', label: 'Protection' },
  { href: '#seasons', label: 'Seasons' },
  { href: '#methodology', label: 'Method' },
]

export default function Hero() {
  return (
    <header className="grain relative overflow-hidden bg-char text-paper">
      {/* ember glow */}
      <div
        aria-hidden
        className="flicker pointer-events-none absolute -bottom-72 left-1/2 -z-10 h-[720px] w-[1400px] max-w-[160vw] -translate-x-1/2 rounded-[50%]"
        style={{
          background:
            'radial-gradient(closest-side, rgba(245,159,0,0.45), rgba(217,72,15,0.35) 45%, rgba(154,42,10,0.15) 70%, transparent)',
        }}
      />

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <a href="#" className="font-mono text-xs uppercase tracking-[0.25em] text-paper/80">
          Peru <span className="text-flame">·</span> Fire Atlas
        </a>
        <ul className="hidden gap-6 font-mono text-xs uppercase tracking-[0.15em] text-paper/60 md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="transition-colors hover:text-flame">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl px-5 pb-40 pt-16 md:px-8 md:pb-48 md:pt-24">
        <p className="rise font-mono text-xs uppercase tracking-[0.25em] text-flame">
          Wildfire Hotspot Analysis in Peru · 2000–2024
        </p>
        <h1
          className="rise mt-6 max-w-4xl font-display text-5xl font-medium leading-[0.95] tracking-tight sm:text-7xl md:text-8xl"
          style={{ animationDelay: '0.1s' }}
        >
          Where Peru&rsquo;s forests <em className="font-normal italic text-flame">burn</em>
        </h1>
        <p
          className="rise mt-8 max-w-2xl text-lg leading-relaxed text-paper/75"
          style={{ animationDelay: '0.2s' }}
        >
          Twenty-four years of satellite fire detections over Peru&rsquo;s tree cover, mapped
          against national protected areas, Indigenous territories and provinces. Built from NASA
          FIRMS, MODIS MCD64A1 burned area and Sentinel-2 land cover.
        </p>

        <div
          className="rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
          style={{ animationDelay: '0.3s' }}
        >
          <a
            href="#map"
            className="rounded-full bg-paper px-6 py-3 text-sm font-medium text-char transition-colors hover:bg-flame"
          >
            Explore the map ↓
          </a>
          <a
            href="https://github.com/bikal3/peru-wildfire"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-paper/80 underline decoration-paper/30 underline-offset-4 transition-colors hover:text-flame"
          >
            GitHub
          </a>
          <span className="text-sm text-paper/60">
            By{' '}
            <a
              href="https://bikal3.com.np/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper/90 underline decoration-paper/30 underline-offset-4 transition-colors hover:text-flame"
            >
              Bikal Shrestha
            </a>
          </span>
        </div>

        <ul
          className="rise mt-12 flex flex-wrap gap-2"
          style={{ animationDelay: '0.4s' }}
        >
          {SKILL_TAGS.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-paper/15 px-3 py-1 font-mono text-[11px] tracking-wide text-paper/60"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
