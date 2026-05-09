'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { hero, site } from '@/content/copy'
import { useReducedMotion } from '@/components/shared/ReducedMotionGate'

interface HeroOverlaysProps {
  /** 0–1 scroll progress; undefined = static (fallback mode) */
  progress?: number
}

export function HeroOverlays({ progress }: HeroOverlaysProps) {
  const reducedMotion = useReducedMotion()
  const wrapRef = useRef<HTMLDivElement>(null)

  // Fallback mode: animate all overlays sequentially on mount
  useEffect(() => {
    if (progress !== undefined) return // handled by parent scrub logic
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
      tl.from('[data-overlay="0"]', { opacity: 0, y: 24, duration: 0.8 })
        .from('[data-overlay="1"]', { opacity: 0, y: 24, duration: 0.7 }, '+=0.4')
        .from('[data-overlay="2"] [data-stat]', {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.15,
        }, '+=0.3')
        .from('[data-overlay="3"]', { opacity: 0, y: 16, duration: 0.6 }, '+=0.4')
        .from('[data-arrow]', {
          opacity: 0,
          y: -8,
          duration: 0.5,
          repeat: -1,
          yoyo: true,
        }, '-=0.2')
    }, wrapRef)

    return () => ctx.revert()
  }, [progress, reducedMotion])

  const showAll = progress === undefined // fallback: always visible

  return (
    <div ref={wrapRef} className="relative z-10 flex flex-col items-center justify-end h-full pb-16 md:pb-24 px-6 text-center pointer-events-none">
      {/* Wordmark top-left — rendered by HeroFallback to avoid z-index issues */}

      {/* Overlay 0: school identity */}
      <div
        data-overlay="0"
        className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 ${
          showAll || (progress !== undefined && progress < 0.25) ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p className="font-mono text-xs md:text-sm tracking-[0.2em] uppercase text-gold mb-4">
          {hero.eyebrow}
        </p>
        <h1 className="font-display font-medium text-[3rem] md:text-[6rem] lg:text-[7.5rem] leading-none text-white mb-4">
          {hero.headline}
        </h1>
        <p className="font-body text-lg md:text-xl text-white/80 max-w-lg">
          {hero.subline}
        </p>
      </div>

      {/* Overlay 1: ethos line */}
      <div
        data-overlay="1"
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
          showAll || (progress !== undefined && progress >= 0.25 && progress < 0.5) ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p className="font-display font-medium text-[2rem] md:text-[3.5rem] leading-tight text-white max-w-2xl px-6">
          {hero.line2}
        </p>
      </div>

      {/* Overlay 2: stats */}
      <div
        data-overlay="2"
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
          showAll || (progress !== undefined && progress >= 0.5 && progress < 0.75) ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex flex-col sm:flex-row gap-10 sm:gap-16 items-center">
          {hero.stats.map((s, i) => (
            <div key={i} data-stat className="text-center">
              <div className="font-display font-medium text-[3rem] md:text-[4.5rem] leading-none text-white">
                {s.value}
              </div>
              <div className="font-mono text-xs tracking-widest uppercase text-gold/80 mt-2 max-w-[180px]">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Overlay 3: CTA + arrow */}
      <div
        data-overlay="3"
        className={`absolute inset-0 flex flex-col items-center justify-center gap-6 transition-opacity duration-500 ${
          showAll || (progress !== undefined && progress >= 0.75) ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p className="font-display font-medium text-[2rem] md:text-[3rem] text-white">
          {hero.cta}
        </p>
        <div data-arrow>
          <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-8 h-8 text-gold"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  )
}
