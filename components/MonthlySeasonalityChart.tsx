'use client'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts'
import { MONTHLY_STATS } from '@/lib/constants'

const PEAK_MONTHS = new Set(['Aug', 'Sep'])
const TICK = { fontSize: 11, fill: '#8a837b', fontFamily: 'var(--font-mono)' }

export default function MonthlySeasonalityChart() {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ember">Fire seasonality</p>
      <p className="mt-2 text-sm text-ink-soft">
        Hotspots by month · All years (2000–2024) · Peak: August–September, the height of the
        dry season
      </p>
      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={MONTHLY_STATS} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="rgba(28,25,23,0.08)" vertical={false} />
            <XAxis dataKey="month" tick={TICK} axisLine={false} tickLine={false} />
            <YAxis tick={TICK} width={48} axisLine={false} tickLine={false} />
            <Tooltip
              cursor={{ fill: 'rgba(28,25,23,0.05)' }}
              contentStyle={{ background: '#15110e', border: 'none', borderRadius: 8, color: '#f4efe6', fontSize: 12 }}
              itemStyle={{ color: '#f4efe6' }}
              formatter={(value) => [Number(value).toLocaleString(), 'Hotspots']}
            />
            <Bar dataKey="hotspots" radius={[4, 4, 0, 0]}>
              {MONTHLY_STATS.map(({ month }) => (
                <Cell key={month} fill={PEAK_MONTHS.has(month) ? '#d9480f' : '#cfc5b5'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
