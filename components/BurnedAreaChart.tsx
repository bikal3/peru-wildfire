'use client'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import { ANNUAL_STATS } from '@/lib/constants'
import SectionHeader from './SectionHeader'

const TICK = { fontSize: 11, fill: '#8a837b', fontFamily: 'var(--font-mono)' }

export default function BurnedAreaChart() {
  return (
    <section id="burned" className="mx-auto max-w-6xl scroll-mt-8 px-5 py-24 md:px-8">
      <SectionHeader index="05" kicker="Cross-check" title={<>Active Fire Hotspots vs Burned Area</>}>
        Two independent satellite products, one story. Annual FIRMS hotspot counts track MODIS
        MCD64A1 burned-area polygons closely (Pearson r ≈ 0.83, 2001–2024), with 2005, 2010 and
        2024 standing out in both.
      </SectionHeader>

      <div className="rounded-2xl border border-line bg-paper-2/50 p-6 md:p-8">
        <div className="mb-6 flex flex-wrap items-center gap-6 text-sm text-ink-soft">
          <span className="flex items-center gap-2">
            <span className="inline-block h-0.5 w-6 rounded bg-ember" />
            Fire Hotspots <span className="font-mono text-[11px] text-ink-faint">(left axis)</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-0.5 w-6 rounded bg-moss" />
            Burned Areas <span className="font-mono text-[11px] text-ink-faint">(right axis, polygon count)</span>
          </span>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={ANNUAL_STATS} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="rgba(28,25,23,0.08)" vertical={false} />
              <XAxis dataKey="year" tick={TICK} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tick={TICK} width={44} axisLine={false} tickLine={false} />
              <YAxis yAxisId="right" orientation="right" tick={TICK} width={44} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#15110e', border: 'none', borderRadius: 8, color: '#f4efe6', fontSize: 12 }}
                labelStyle={{ color: '#f59f00', fontFamily: 'var(--font-mono)' }}
                formatter={(value, name) => [Number(value).toLocaleString(), name]}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="hotspots"
                stroke="#d9480f"
                strokeWidth={2.25}
                name="Fire Hotspots"
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="burnedArea"
                stroke="#2f5d46"
                strokeWidth={2.25}
                name="Burned Areas"
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-4 font-mono text-[11px] text-ink-faint">
          Burned area is counted as MCD64A1 polygons per year, not hectares.
        </p>
      </div>
    </section>
  )
}
