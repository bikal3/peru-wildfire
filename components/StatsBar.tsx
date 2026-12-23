import { STATS } from '@/lib/constants'

export default function StatsBar() {
  return (
    <div className="relative z-10 mx-auto -mt-28 max-w-6xl px-5 md:px-8">
      <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_30px_60px_-30px_rgba(21,17,14,0.45)] lg:grid-cols-4">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col p-5 md:p-7 ${i % 2 ? 'border-l border-line' : ''} ${
              i > 1 ? 'border-t border-line lg:border-t-0' : ''
            } ${i === 2 ? 'lg:border-l' : ''}`}
          >
            <dt className="order-2 mt-2 text-sm font-medium text-ink">{stat.label}</dt>
            <dd className="order-1 font-display text-4xl font-medium tracking-tight text-ember md:text-5xl">
              {stat.value}
            </dd>
            <dd className="order-3 mt-1 font-mono text-[11px] leading-snug text-ink-faint">{stat.note}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
