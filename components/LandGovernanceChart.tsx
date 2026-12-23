import { LAND_GOV_STATS, PROTECTED_AREA_HITS } from '@/lib/constants'
import SectionHeader from './SectionHeader'

const TOTAL = LAND_GOV_STATS.reduce((s, r) => s + r.count, 0)

export default function LandGovernanceChart() {
  return (
    <section id="protection" className="mx-auto max-w-6xl scroll-mt-8 px-5 py-24 md:px-8">
      <SectionHeader index="03" kicker="Protection" title={<>Fire by Land Governance Type</>}>
        Each forest fire detection was intersected with SERNANP national, regional and private
        protected areas. All years, 2000–2024.
      </SectionHeader>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Headline finding */}
        <div className="grain relative overflow-hidden rounded-2xl bg-char p-7 text-paper md:p-10 lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-flame">Key finding</p>
          <p className="mt-4 font-display text-7xl font-medium tracking-tight text-paper md:text-8xl">
            98.6<span className="text-flame">%</span>
          </p>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-paper/75">
            98.6% of detected fires burned in unprotected forest. Only 439 detections fell inside
            any protected area, and 329 hotspots (1.0%) fell within national protected areas.
          </p>

          {/* Proportion bar */}
          <div className="mt-8 flex h-3 overflow-hidden rounded-full bg-paper/10" aria-hidden>
            {LAND_GOV_STATS.map(({ type, count, color }) => (
              <div
                key={type}
                style={{ width: `${(count / TOTAL) * 100}%`, minWidth: count ? 3 : 0, backgroundColor: color }}
              />
            ))}
          </div>
          <ul className="mt-6 space-y-3">
            {LAND_GOV_STATS.map(({ type, count, pct, color }) => (
              <li key={type} className="flex items-center gap-3 text-sm">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
                <span className="text-paper/85">{type}</span>
                <span className="ml-auto font-mono text-xs tabular-nums text-paper/50">
                  {count.toLocaleString()} · {pct}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Protected areas hit */}
        <div className="rounded-2xl border border-line bg-paper-2/50 p-7 md:p-10 lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-moss">Inside the reserves</p>
          <h3 className="mt-3 font-display text-2xl font-medium leading-tight text-ink">
            Most-affected national protected areas
          </h3>
          <ol className="mt-6 space-y-4">
            {PROTECTED_AREA_HITS.map(({ name, count }, i) => (
              <li key={name}>
                <div className="flex items-baseline gap-3 text-sm">
                  <span className="font-mono text-xs text-ink-faint">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-ink">{name}</span>
                  <span className="ml-auto font-mono text-xs tabular-nums text-ink-soft">{count}</span>
                </div>
                <div className="ml-8 mt-1.5 h-1 rounded-full bg-ink/5">
                  <div
                    className="h-1 rounded-full bg-moss"
                    style={{ width: `${(count / PROTECTED_AREA_HITS[0].count) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-xs leading-relaxed text-ink-faint">
            El Sira Communal Reserve alone holds 53% of the detections inside national protected
            areas.
          </p>
        </div>
      </div>
    </section>
  )
}
