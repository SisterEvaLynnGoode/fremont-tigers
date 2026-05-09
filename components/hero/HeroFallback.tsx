'use client'

import Image from 'next/image'
import { site, hero } from '@/content/copy'
import { HeroOverlays } from './HeroOverlays'

export function HeroFallback() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen overflow-hidden bg-ink"
      aria-label="Hero — Fremont High School"
    >
      {/* Background image */}
      <Image
        src="/campus/fremont-entrance.jpg"
        alt="Fremont High School entrance showing the Spanish-revival building, Tiger Stadium, and basketball courts"
        fill
        className="object-cover object-center"
        priority
        sizes="100vw"
      />

      {/* Bottom gradient for text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,15,17,0.85)_0%,rgba(14,15,17,0.4)_40%,transparent_100%)]"
      />

      {/* Dev banner — visible only in development */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute top-0 left-0 right-0 z-50 bg-yellow-400 text-ink font-mono text-xs px-4 py-2 text-center">
          {hero.devBanner}
        </div>
      )}

      {/* Wordmark + enroll — top of viewport */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8">
        <a href="/" aria-label="Fremont High School home">
          <span className="font-display font-medium text-xl md:text-2xl text-white tracking-tight">
            {site.wordmark}
          </span>
        </a>
        <a
          href={site.enrollUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs tracking-widest uppercase text-gold hover:text-yellow-300 transition-colors"
        >
          Enroll →
        </a>
      </div>

      {/* Animated text overlays */}
      <div className="absolute inset-0 z-10">
        <HeroOverlays />
      </div>
    </section>
  )
}
