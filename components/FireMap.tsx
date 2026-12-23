'use client'
import 'maplibre-gl/dist/maplibre-gl.css'
import type { FilterSpecification } from 'maplibre-gl'
import { Map, Source, Layer, NavigationControl } from 'react-map-gl/maplibre'
import { useEffect, useState } from 'react'
import { LAYERS, PERU_VIEW, MAP_STYLE, YEAR_RANGE, LayerId } from '@/lib/constants'
import SectionHeader from './SectionHeader'

const DEFAULT_ON: LayerId[] = ['hotspots', 'protected']

const DATA_URL = Object.fromEntries(LAYERS.map(l => [l.id, l.dataUrl])) as Record<LayerId, string>
const COLOR = Object.fromEntries(LAYERS.map(l => [l.id, l.color])) as Record<LayerId, string>

const HEAT_RAMP = ['#fde68a', '#f59f00', '#d9480f', '#9a2a0a']

interface FireMapProps {
  onYearChange?: (year: number | null) => void
}

export default function FireMap({ onYearChange }: FireMapProps) {
  const [active, setActive] = useState<Set<LayerId>>(new Set(DEFAULT_ON))
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)

  const toggle = (id: LayerId) =>
    setActive((prev) => {
      const next = new Set(prev)
      if (next.has(id)) { next.delete(id) } else { next.add(id) }
      return next
    })

  const selectYear = (year: number | null) => {
    setSelectedYear(year)
    onYearChange?.(year)
  }

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPlaying(false)
    selectYear(parseInt(e.target.value, 10))
  }

  const handleAllYears = () => {
    setPlaying(false)
    selectYear(null)
  }

  const togglePlay = () => {
    if (!playing && (selectedYear === null || selectedYear >= YEAR_RANGE.max)) selectYear(YEAR_RANGE.min)
    setPlaying((p) => !p)
  }

  // Step one year every 900 ms while playing; stop at the last year
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => {
      if (selectedYear === null || selectedYear >= YEAR_RANGE.max) { setPlaying(false); return }
      selectYear(selectedYear + 1)
    }, 900)
    return () => clearTimeout(t)
  }, [playing, selectedYear]) // eslint-disable-line react-hooks/exhaustive-deps

  const yearFilter = selectedYear
    ? ['==', ['slice', ['get', 'ACQ_DATE'], 0, 4], String(selectedYear)]
    : undefined

  return (
    <section id="map" className="mx-auto max-w-6xl scroll-mt-8 px-5 pb-24 pt-24 md:px-8">
      <SectionHeader
        index="01"
        kicker="The map"
        title={<>Twenty-four fire seasons, <em className="italic text-ember">one map</em></>}
      >
        Heat density of every forest fire detection, weighted by brightness temperature. Drag the
        slider or press play to watch the fire seasons year by year; the provincial ranking below
        follows your selection.
      </SectionHeader>

      <div className="overflow-hidden rounded-2xl border border-line bg-paper-2/60">
        {/* Controls */}
        <div className="flex flex-col gap-4 border-b border-line p-4 md:p-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <button
              onClick={togglePlay}
              aria-label={playing ? 'Pause timeline' : 'Play timeline'}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-paper transition-colors hover:bg-ember"
            >
              {playing ? (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden><rect x="1" y="1" width="3.5" height="10" fill="currentColor" /><rect x="7.5" y="1" width="3.5" height="10" fill="currentColor" /></svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden><path d="M2 1l9 5-9 5z" fill="currentColor" /></svg>
              )}
            </button>
            <div className="min-w-[150px] flex-1">
              <label htmlFor="year-slider" className="sr-only">
                Filter year
              </label>
              <input
                id="year-slider"
                type="range"
                min={YEAR_RANGE.min}
                max={YEAR_RANGE.max}
                value={selectedYear ?? YEAR_RANGE.max}
                onChange={handleYearChange}
                className="w-full"
                aria-label="Select year"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-ink-faint">
                <span>{YEAR_RANGE.min}</span>
                <span>{YEAR_RANGE.max}</span>
              </div>
            </div>
            <span className="w-16 text-right font-display text-3xl font-medium tabular-nums text-ember" aria-live="polite">
              {selectedYear ?? 'All'}
            </span>
            <button
              onClick={handleAllYears}
              disabled={selectedYear === null}
              className="shrink-0 rounded-full border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-soft transition-colors hover:border-ink hover:text-ink disabled:opacity-40"
            >
              All years
            </button>
          </div>

          {/* Layer toggles */}
          <div className="flex flex-wrap gap-2 border-t border-line pt-4">
            {LAYERS.map(({ id, label, color }) => {
              const on = active.has(id)
              return (
                <button
                  key={id}
                  onClick={() => toggle(id)}
                  aria-pressed={on}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                    on ? 'border-ink/20 bg-paper text-ink shadow-sm' : 'border-transparent text-ink-faint'
                  }`}
                >
                  <span
                    aria-hidden
                    className="h-2.5 w-2.5 rounded-full transition-opacity"
                    style={{ backgroundColor: color, opacity: on ? 1 : 0.35 }}
                  />
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Map */}
        <div className="relative h-[460px] md:h-[600px]">
          <Map initialViewState={PERU_VIEW} mapStyle={MAP_STYLE} style={{ width: '100%', height: '100%' }}>
            <NavigationControl position="top-right" />

            {/* Fire hotspot heatmap */}
            {active.has('hotspots') && (
              <Source id="hotspots" type="geojson" data={DATA_URL.hotspots}>
                <Layer
                  id="hotspots-heat"
                  type="heatmap"
                  {...(yearFilter ? { filter: yearFilter as unknown as FilterSpecification } : {})}
                  paint={{
                    'heatmap-weight': ['interpolate', ['linear'], ['get', 'BRIGHTNESS'], 300, 0, 500, 1],
                    'heatmap-color': [
                      'interpolate', ['linear'], ['heatmap-density'],
                      0, 'rgba(0,0,0,0)',
                      0.2, HEAT_RAMP[0],
                      0.5, HEAT_RAMP[1],
                      0.8, HEAT_RAMP[2],
                      1.0, HEAT_RAMP[3],
                    ],
                    'heatmap-radius': 15,
                    'heatmap-opacity': 0.85,
                  }}
                />
              </Source>
            )}

            {/* Protected areas */}
            {active.has('protected') && (
              <Source id="protected" type="geojson" data={DATA_URL.protected}>
                <Layer id="protected-fill" type="fill" paint={{ 'fill-color': COLOR.protected, 'fill-opacity': 0.22 }} />
                <Layer id="protected-outline" type="line" paint={{ 'line-color': COLOR.protected, 'line-width': 1.2 }} />
              </Source>
            )}

            {/* Indigenous territories */}
            {active.has('indigenous') && (
              <Source id="indigenous" type="geojson" data={DATA_URL.indigenous}>
                <Layer id="indigenous-fill" type="fill" paint={{ 'fill-color': COLOR.indigenous, 'fill-opacity': 0.18 }} />
                <Layer id="indigenous-outline" type="line" paint={{ 'line-color': COLOR.indigenous, 'line-width': 0.8 }} />
              </Source>
            )}

            {/* Country boundary */}
            {active.has('boundary') && (
              <Source id="boundary" type="geojson" data={DATA_URL.boundary}>
                <Layer
                  id="boundary-line"
                  type="line"
                  paint={{ 'line-color': COLOR.boundary, 'line-width': 1.5, 'line-dasharray': [4, 2] }}
                />
              </Source>
            )}
          </Map>

          {/* Heat legend */}
          {active.has('hotspots') && (
            <div className="pointer-events-none absolute bottom-4 left-4 rounded-lg bg-paper/90 px-3 py-2 shadow-sm backdrop-blur">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-faint">Fire density</p>
              <div
                className="mt-1.5 h-2 w-36 rounded-full"
                style={{ background: `linear-gradient(90deg, ${HEAT_RAMP.join(',')})` }}
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-ink-soft">
                <span>Low</span>
                <span>High</span>
              </div>
            </div>
          )}
        </div>
      </div>
      <p className="mt-3 font-mono text-[11px] text-ink-faint">
        Data: NASA FIRMS · SERNANP · MINAM · Base map: OpenFreeMap / OpenStreetMap
      </p>
    </section>
  )
}
