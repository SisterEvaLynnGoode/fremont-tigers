import Image from 'next/image'
import { welcome } from '@/content/copy'

export function WelcomeSection() {
  return (
    <section
      id="welcome"
      className="bg-cream text-ink py-24 md:py-36 lg:py-44"
      aria-label="Welcome to Fremont"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Two-column header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20 lg:mb-28">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-forest/60 mb-4">
              {welcome.eyebrow}
            </p>
            <h2 className="font-display font-medium text-[2.5rem] md:text-[3.5rem] lg:text-[4rem] leading-tight text-ink">
              {welcome.headline}
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-5">
            {welcome.body.map((para, i) => (
              <p key={i} className="font-body text-base md:text-lg text-ink/80 leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Stat tiles */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-ink/10">
          {welcome.stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-cream p-8 md:p-10 flex flex-col gap-2"
            >
              <div className="font-display font-medium text-[2.2rem] md:text-[2.8rem] leading-none text-forest">
                {stat.value}
              </div>
              <div className="font-body text-sm text-ink/70 leading-snug">
                {stat.label}
              </div>
              <div className="font-mono text-[10px] tracking-widest uppercase text-ink/40 mt-auto pt-2">
                {stat.source}
              </div>
            </div>
          ))}
        </div>

        {/* Campus image strip */}
        <div className="mt-px grid grid-cols-2 md:grid-cols-3 gap-px bg-ink/10">
          <div className="relative aspect-[4/3] bg-ink/5">
            <Image
              src="/campus/modern-classroom.jpg"
              alt="Modern collaborative classroom at Fremont High School"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
          </div>
          <div className="relative aspect-[4/3] bg-ink/5">
            <Image
              src="/campus/modern-hallway-skylight.jpg"
              alt="Fremont High School interior corridor with skylight and student mural"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
          </div>
          <div className="relative aspect-[4/3] bg-ink/5 col-span-2 md:col-span-1">
            <Image
              src="/campus/modern-campus-exterior.jpg"
              alt="Fremont High School modern wing courtyard exterior"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
