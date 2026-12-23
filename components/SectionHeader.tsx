interface SectionHeaderProps {
  index: string
  kicker: string
  title: React.ReactNode
  children?: React.ReactNode
}

export default function SectionHeader({ index, kicker, title, children }: SectionHeaderProps) {
  return (
    <div className="mb-10 grid gap-4 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-3">
        <p className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
          <span className="text-ember">{index}</span>
          <span className="h-px w-8 bg-line" aria-hidden />
          {kicker}
        </p>
      </div>
      <div className="md:col-span-9">
        <h2 className="font-display text-3xl font-medium leading-[1.05] tracking-tight text-ink md:text-5xl">
          {title}
        </h2>
        {children && (
          <div className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{children}</div>
        )}
      </div>
    </div>
  )
}
