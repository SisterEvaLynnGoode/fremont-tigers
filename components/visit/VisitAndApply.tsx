import Image from 'next/image'
import { visitApply } from '@/content/copy'
import { ExternalLink } from '@/components/shared/ExternalLink'

export function VisitAndApply() {
  return (
    <section
      id="visit"
      className="bg-ink text-white py-24 md:py-36 lg:py-44"
      aria-label="Visit Fremont and enrollment information"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-gold/70 mb-12">
          {visitApply.eyebrow}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Visit column */}
          <div>
            <h2 className="font-display font-medium text-[2.5rem] md:text-[4rem] leading-tight mb-6">
              {visitApply.visitHeadline}
            </h2>
            <p className="font-body text-base md:text-lg text-white/70 leading-relaxed mb-3">
              {visitApply.visitBody}
            </p>
            {process.env.NODE_ENV === 'development' && (
              <p className="font-mono text-xs text-amber-400/70 bg-amber-900/20 p-3 rounded mb-6">
                {visitApply.visitPlaceholder}
              </p>
            )}
            <a
              href={visitApply.visitCtaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-2
                border border-white/30 text-white
                font-mono text-xs tracking-widest uppercase
                px-6 py-4
                hover:border-gold hover:text-gold transition-colors
                mt-4
              "
            >
              {visitApply.visitCta}
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" className="w-3 h-3 opacity-60">
                <path d="M10 1H7V2.5H9.5V9.5H2.5V7H1V11H11V1H10Z" fill="currentColor"/>
                <path d="M5.5 1H1V5.5H2.5V3.56L7.47 8.53L8.53 7.47L3.56 2.5H5.5V1Z" fill="currentColor"/>
              </svg>
            </a>
          </div>

          {/* Enroll column */}
          <div className="lg:border-l lg:border-white/10 lg:pl-16">
            <h2 className="font-display font-medium text-[2.5rem] md:text-[4rem] leading-tight mb-6">
              {visitApply.enrollHeadline}
            </h2>
            <p className="font-body text-base md:text-lg text-white/70 leading-relaxed mb-8">
              {visitApply.enrollBody}
            </p>
            <a
              href={visitApply.enrollCtaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-block
                bg-gold text-ink
                font-mono text-xs tracking-widest uppercase
                px-8 py-4
                hover:bg-yellow-300 transition-colors
                mb-4
              "
            >
              {visitApply.enrollCta} →
            </a>
            <p className="font-mono text-xs text-white/30 max-w-xs leading-relaxed">
              {visitApply.enrollCaption}
            </p>
          </div>
        </div>

        {/* Athletic field image */}
        <div className="relative w-full aspect-[16/7] mt-20 md:mt-28 overflow-hidden">
          <Image
            src="/campus/football-field.jpg"
            alt="Fremont High School Tiger Stadium athletic field during a game"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-ink/30" />
        </div>
      </div>
    </section>
  )
}
