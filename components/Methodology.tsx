import SectionHeader from './SectionHeader'

const DATA_SOURCES = [
  { name: 'NASA FIRMS', detail: 'MODIS Collection 6.1 active fires, Terra & Aqua, confidence ≥ 80%' },
  { name: 'MODIS MCD64A1', detail: 'Monthly burned area, Collection 6.1' },
  { name: 'Sentinel-2 LULC 2024', detail: '10 m land cover, used to keep tree-cover detections' },
  { name: 'SERNANP', detail: 'National, regional & private protected areas' },
  { name: 'MINAM', detail: 'Titled native community boundaries' },
]

const PIPELINE = [
  'Filter active-fire detections to high confidence and clip to Peru',
  'Keep only detections on 2024 tree cover',
  'Spatial join with protected areas, native communities and provinces',
  'Annual trends, year × month heatmap and STL decomposition',
  'DBSCAN clustering (haversine, 2 km radius, min. 3 points)',
]

const TOOLS = ['Python', 'GeoPandas', 'Pandas', 'scikit-learn', 'QGIS', 'ArcGIS Pro', 'Jupyter']

export default function Methodology() {
  return (
    <section id="methodology" className="scroll-mt-8 border-t border-line bg-paper-2/50">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8">
        <SectionHeader index="06" kicker="Method" title={<>Methodology &amp; Tools</>} />

        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">Data sources</h3>
            <ul className="divide-y divide-line border-y border-line">
              {DATA_SOURCES.map(({ name, detail }) => (
                <li key={name} className="py-3">
                  <p className="text-sm font-medium text-ink">{name}</p>
                  <p className="mt-0.5 text-sm text-ink-soft">{detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-7">
            <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">Analysis pipeline</h3>
            <ol className="space-y-4">
              {PIPELINE.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ember/40 font-mono text-[11px] text-ember">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-sm text-ink">{step}</span>
                </li>
              ))}
            </ol>

            <h3 className="mb-4 mt-10 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">Tools</h3>
            <ul className="flex flex-wrap gap-2">
              {TOOLS.map((t) => (
                <li key={t} className="rounded-full border border-line bg-paper px-3 py-1 font-mono text-[11px] text-ink-soft">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
