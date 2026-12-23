export default function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-char text-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <p className="max-w-3xl font-display text-3xl font-medium leading-tight tracking-tight md:text-4xl">
          Nearly every fire here burned outside protected land.{' '}
          <span className="italic text-flame">98.6% of them, across 24 years of satellite record.</span>
        </p>
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-paper/10 pt-6 text-sm text-paper/60">
          <span>
            © 2025{' '}
            <a
              href="https://bikal3.com.np/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper/90 underline decoration-paper/30 underline-offset-4 transition-colors hover:text-flame"
            >
              Bikal Shrestha
            </a>
            {' '}· Peru Fire Analysis · Built with Next.js + MapLibre GL
          </span>
          <div className="flex gap-6">
            <a href="https://github.com/bikal3/peru-wildfire" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-flame">
              GitHub ↗
            </a>
            <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/data/fire_hotspots.geojson`} download className="transition-colors hover:text-flame">
              Download data (GeoJSON) ↓
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
