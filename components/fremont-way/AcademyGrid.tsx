import Image from 'next/image'
import { fremontWay } from '@/content/copy'
import { academies } from '@/content/academies'
import { ExternalLink } from '@/components/shared/ExternalLink'

export function AcademyGrid() {
  return (
    <section
      id="fremont-way"
      className="bg-ink text-white py-24 md:py-36 lg:py-44"
      aria-label="Academies and programs"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className="mb-16 md:mb-20">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-gold/70 mb-4">
            {fremontWay.eyebrow}
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end gap-6 lg:gap-16">
            <h2 className="font-display font-medium text-[2.5rem] md:text-[3.5rem] leading-tight text-white">
              {fremontWay.headline}
            </h2>
            <p className="font-body text-base text-white/60 max-w-md lg:pb-1">
              {fremontWay.subhead}
            </p>
          </div>
        </div>

        {/* Tiger mural image */}
        <div className="relative w-full aspect-[21/9] mb-16 md:mb-20 overflow-hidden">
          <Image
            src="/campus/tiger-gym-mural.jpg"
            alt="Massive tiger mural painted on the wall of Fremont High School gymnasium"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-ink/30" />
          <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
            <p className="font-mono text-xs tracking-widest uppercase text-gold/80">
              Tiger Stadium · Fremont High School
            </p>
          </div>
        </div>

        {/* Academy cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06]">
          {academies.map((academy) => (
            <article
              key={academy.id}
              className="bg-card-dark p-7 md:p-8 flex flex-col gap-4 group"
              style={{ border: '1px solid rgba(232,178,58,0.08)' }}
            >
              <p className="font-mono text-[10px] tracking-widest uppercase text-gold/60">
                {academy.eyebrow}
              </p>
              <h3 className="font-display font-medium text-xl md:text-[1.375rem] leading-snug text-white">
                {academy.title}
              </h3>
              <p className="font-body text-sm text-white/60 leading-relaxed flex-1">
                {academy.description}
              </p>
              {academy.needsLink ? (
                <span className="font-mono text-xs text-gold/40 italic">
                  {academy.href}
                </span>
              ) : (
                <ExternalLink
                  href={academy.href}
                  className="font-mono text-xs tracking-widest uppercase text-gold hover:text-yellow-300 transition-colors mt-auto"
                >
                  Learn more
                </ExternalLink>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
