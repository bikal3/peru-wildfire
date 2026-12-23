import { REGIONAL_STATS } from '@/lib/constants'
import SectionHeader from './SectionHeader'

interface RegionalTableProps {
  year: number | null
}

export default function RegionalTable({ year }: RegionalTableProps) {
  const key = year !== null ? String(year) : 'all'
  const rows = REGIONAL_STATS[key] ?? []
  const maxCount = rows[0]?.count ?? 1
  const total = rows.reduce((s, r) => s + r.count, 0)

  return (
    <section id="regions" className="scroll-mt-8 border-t border-line bg-paper-2/50">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8">
        <SectionHeader
          index="02"
          kicker="Regions"
          title={<>Where the fires <em className="italic text-ember">concentrate</em></>}
        >
          The top 20 provinces by forest fire detections. Most of the burning sits on the Amazon
          agricultural frontier of Huánuco, Ucayali, Madre de Dios and San Martín.
        </SectionHeader>

        <div className="mb-4 flex items-baseline justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-ink-soft">
            {year ? `Year: ${year}` : 'All years (2000–2024)'}
          </p>
          <p className="font-mono text-[11px] text-ink-faint">
            {total.toLocaleString()} detections in the top {rows.length}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line bg-paper">
          <table className="w-full text-sm">
            <thead className="border-b border-line font-mono text-[11px] uppercase tracking-wider text-ink-faint">
              <tr>
                <th className="w-14 px-4 py-3 text-left font-normal">Rank</th>
                <th className="px-4 py-3 text-left font-normal">Province</th>
                <th className="px-4 py-3 text-right font-normal">Hotspots</th>
                <th className="hidden w-28 px-4 py-3 text-right font-normal sm:table-cell">% of top 20</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ region, count }, i) => {
                const pct = total > 0 ? ((count / total) * 100).toFixed(1) : '0.0'
                const barWidth = Math.max(1, Math.round((count / maxCount) * 100))
                return (
                  <tr key={region} className="border-t border-line transition-colors first:border-t-0 hover:bg-paper-2/60">
                    <td className={`px-4 py-3 font-mono text-xs ${i < 3 ? 'text-ember' : 'text-ink-faint'}`}>#{i + 1}</td>
                    <td className="px-4 py-3">
                      <span className="font-medium text-ink">{region}</span>
                      <div className="mt-1.5 h-1 rounded-full bg-ink/5">
                        <div
                          className="h-1 rounded-full bg-gradient-to-r from-flame to-ember"
                          style={{ width: `${barWidth}%` }}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-ink">
                      {count.toLocaleString()}
                    </td>
                    <td className="hidden px-4 py-3 text-right font-mono tabular-nums text-ink-faint sm:table-cell">{pct}%</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
