import { involved } from '@/content/copy'
import { ExternalLink } from '@/components/shared/ExternalLink'

const columns = [
  {
    key: 'donate',
    data: (d: typeof involved) => d.donate,
  },
  {
    key: 'partner',
    data: (d: typeof involved) => d.partner,
  },
  {
    key: 'alumni',
    data: (d: typeof involved) => d.alumni,
  },
] as const

export function GetInvolved() {
  return (
    <section
      id="involved"
      className="bg-cream text-ink py-24 md:py-36 lg:py-44"
      aria-label="Ways to get involved with Fremont High School"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-forest/50 mb-4">
            {involved.eyebrow}
          </p>
          <h2 className="font-display font-medium text-[2.5rem] md:text-[3.5rem] leading-tight text-ink">
            {involved.headline}
          </h2>
          <p className="font-body text-base text-ink/60 mt-3 max-w-lg">
            {involved.subhead}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink/10">
          {[involved.donate, involved.partner, involved.alumni].map((col) => (
            <div key={col.headline} className="bg-cream p-8 md:p-10 flex flex-col gap-4">
              <h3 className="font-display font-medium text-[1.5rem] md:text-[1.75rem] leading-tight text-ink">
                {col.headline}
              </h3>
              <p className="font-body text-sm md:text-base text-ink/65 leading-relaxed flex-1">
                {col.body}
              </p>
              <ExternalLink
                href={col.ctaUrl}
                className="
                  inline-block mt-auto
                  border border-forest text-forest
                  font-mono text-xs tracking-widest uppercase
                  px-5 py-3
                  hover:bg-forest hover:text-white transition-colors
                  w-fit
                "
              >
                {col.cta}
              </ExternalLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
