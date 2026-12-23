'use client'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import SectionHeader from './SectionHeader'
import MonthlySeasonalityChart from './MonthlySeasonalityChart'

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

const CHARTS = [
  {
    title: 'Annual Fire Trend',
    caption: 'Detections per year · linear trend +219 fires / yr',
    src: `${BASE}/charts/annual_fire_trend.png`,
    alt: 'Bar chart showing annual fire hotspot counts for Peru',
  },
  {
    title: 'Year × Month Heatmap',
    caption: 'Detections by year and month · peak Sep 2024 (6,242)',
    src: `${BASE}/charts/fire_year_month_heatmap.png`,
    alt: 'Heatmap showing fire hotspot counts by year and month',
  },
  {
    title: 'Seasonal Decomposition',
    caption: 'STL: observed · trend · seasonal · residual',
    src: `${BASE}/charts/monthly_fire_decomposition.png`,
    alt: 'STL decomposition plot of monthly fire time series',
  },
]

type Chart = typeof CHARTS[number]

function Lightbox({ chart, onClose }: { chart: Chart; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={chart.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-char/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-paper shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[70vh] w-full bg-white">
          <Image src={chart.src} alt={chart.alt} fill className="object-contain p-4" unoptimized />
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-line px-6 py-4">
          <div>
            <h3 className="font-display text-lg font-medium text-ink">{chart.title}</h3>
            <p className="font-mono text-[11px] text-ink-faint">{chart.caption}</p>
          </div>
          <button
            onClick={onClose}
            autoFocus
            className="rounded-full border border-line px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-soft hover:border-ink hover:text-ink"
          >
            Close · Esc
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ChartGrid() {
  const [active, setActive] = useState<Chart | null>(null)

  return (
    <section id="seasons" className="scroll-mt-8 border-t border-line bg-paper-2/50">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8">
        <SectionHeader index="04" kicker="Seasons" title={<>Temporal Analysis</>}>
          Peru&rsquo;s fires follow the austral dry season almost to the week. Three quarters of all
          detections land in August and September, when land is cleared and burned for agriculture.
        </SectionHeader>

        <div className="mb-6 rounded-2xl border border-line bg-paper p-6 md:p-8">
          <MonthlySeasonalityChart />
        </div>

        <p className="mb-4 max-w-3xl font-mono text-[11px] leading-relaxed text-ink-faint">
          The figures below use the full national FIRMS record, not only detections on tree cover,
          so their counts run higher than the map and statistics above. Click to enlarge.
        </p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CHARTS.map((chart) => (
            <button
              key={chart.title}
              type="button"
              onClick={() => setActive(chart)}
              className="group cursor-zoom-in overflow-hidden rounded-2xl border border-line bg-paper text-left transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(21,17,14,0.5)]"
            >
              <div className="relative h-52 w-full bg-white">
                <Image
                  src={chart.src}
                  alt={chart.alt}
                  fill
                  className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  unoptimized
                />
              </div>
              <div className="flex items-end justify-between gap-3 border-t border-line px-5 py-4">
                <div>
                  <h3 className="font-display text-lg font-medium text-ink">{chart.title}</h3>
                  <p className="mt-0.5 font-mono text-[11px] text-ink-faint">{chart.caption}</p>
                </div>
                <span aria-hidden className="text-ink-faint transition-colors group-hover:text-ember">↗</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && <Lightbox chart={active} onClose={() => setActive(null)} />}
    </section>
  )
}
