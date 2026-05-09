import { voices } from '@/content/copy'
import { testimonials } from '@/content/testimonials'
import Image from 'next/image'

export function Testimonials() {
  return (
    <section
      id="voices"
      className="bg-cream text-ink py-24 md:py-36 lg:py-44 overflow-hidden"
      aria-label="Community voices and testimonials"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-forest/50 mb-4">
            {voices.eyebrow}
          </p>
          <h2 className="font-display font-medium text-[2.5rem] md:text-[3.5rem] leading-tight text-ink max-w-xl">
            {voices.headline}
          </h2>
          <p className="font-mono text-xs text-ink/40 mt-3">
            {voices.placeholderNote}
          </p>
        </div>

        {/* Hallway image — full bleed above quotes */}
        <div className="relative w-full aspect-[16/7] mb-16 overflow-hidden">
          <Image
            src="/campus/hallway-murals.jpg"
            alt="Fremont High School hallway with large student portrait murals lining the walls above the lockers"
            fill
            className="object-cover"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </div>

        {/* Testimonial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {testimonials.map((t, i) => (
            <blockquote
              key={i}
              className={`flex flex-col gap-4 p-8 md:p-10 bg-white ${
                i % 2 === 1 ? 'md:mt-8' : ''
              }`}
              aria-label={`Testimonial from ${t.name}`}
            >
              {/* Placeholder badge */}
              <span className="placeholder-badge">
                Example — replace with real quote
              </span>

              <p className="font-display font-medium italic text-xl md:text-2xl leading-snug text-ink">
                &ldquo;{t.quote}&rdquo;
              </p>

              <footer className="mt-auto pt-4 border-t border-ink/10">
                <p className="font-mono text-xs tracking-widest uppercase text-ink/50">
                  {t.name}
                </p>
                <p className="font-mono text-xs text-ink/40">
                  {t.role}
                </p>
              </footer>

              {/* NEEDS note — only in development */}
              {process.env.NODE_ENV === 'development' && (
                <p className="font-mono text-[10px] text-amber-700 bg-amber-50 p-2 rounded">
                  {t.needs}
                </p>
              )}
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
