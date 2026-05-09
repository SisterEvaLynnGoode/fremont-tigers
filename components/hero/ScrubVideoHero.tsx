'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site, hero } from '@/content/copy'
import { useReducedMotion } from '@/components/shared/ReducedMotionGate'

gsap.registerPlugin(ScrollTrigger)

const FRAME_COUNT = 120 // 12 s × 10 fps

function loadFrames(): Promise<HTMLImageElement[]> {
  return Promise.all(
    Array.from({ length: FRAME_COUNT }, (_, i) => {
      return new Promise<HTMLImageElement>((resolve) => {
        const img = new window.Image()
        img.src = `/hero/frames/frame_${String(i + 1).padStart(4, '0')}.jpg`
        img.onload = () => resolve(img)
        img.onerror = () => resolve(img) // skip missing frames gracefully
      })
    })
  )
}

function drawFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cw: number,
  ch: number
) {
  // Cover-fit: scale to fill canvas, centre-crop
  const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
  const w = img.naturalWidth * scale
  const h = img.naturalHeight * scale
  ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h)
}

export function ScrubVideoHero() {
  const sectionRef  = useRef<HTMLElement>(null)
  const canvasRef   = useRef<HTMLCanvasElement>(null)
  const framesRef   = useRef<HTMLImageElement[]>([])
  const o0 = useRef<HTMLDivElement>(null)
  const o1 = useRef<HTMLDivElement>(null)
  const o2 = useRef<HTMLDivElement>(null)
  const o3 = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const reducedMotion = useReducedMotion()

  // ── Preload all JPEG frames ──────────────────────────────────────
  useEffect(() => {
    loadFrames().then((imgs) => {
      framesRef.current = imgs
      setReady(true)
    })
  }, [])

  // ── Set up ScrollTrigger once frames are ready ───────────────────
  useEffect(() => {
    const section = sectionRef.current as HTMLElement
    const canvas  = canvasRef.current as HTMLCanvasElement
    if (!sectionRef.current || !canvasRef.current) return

    const ctx = canvas.getContext('2d')!

    function resize() {
      canvas.width  = section.clientWidth
      canvas.height = section.clientHeight
      const f = framesRef.current[0]
      if (f?.complete && f.naturalWidth) drawFrame(ctx, f, canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    // Draw first frame immediately so there's no blank flash
    if (framesRef.current[0]?.complete) {
      drawFrame(ctx, framesRef.current[0], canvas.width, canvas.height)
    }

    // Overlay timeline (paused — GSAP drives progress from scroll)
    const FADE = 0.04
    gsap.set([o0.current, o1.current, o2.current, o3.current], { opacity: 0 })

    const tl = gsap.timeline({ paused: true })
    tl
      .to(o0.current, { opacity: 1, duration: FADE }, 0)
      .to(o0.current, { opacity: 0, duration: FADE }, 0.22)
      .to(o1.current, { opacity: 1, duration: FADE }, 0.25)
      .to(o1.current, { opacity: 0, duration: FADE }, 0.47)
      .to(o2.current, { opacity: 1, duration: FADE }, 0.50)
      .to(o2.current, { opacity: 0, duration: FADE }, 0.72)
      .to(o3.current, { opacity: 1, duration: FADE }, 0.75)

    if (reducedMotion) {
      // Show all overlays, draw last frame, no scroll binding
      gsap.set([o0.current, o1.current, o2.current, o3.current], { opacity: 1 })
      const last = framesRef.current[FRAME_COUNT - 1]
      if (last?.complete) drawFrame(ctx, last, canvas.width, canvas.height)
      return () => window.removeEventListener('resize', resize)
    }

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: '+=400%',
      pin: true,
      scrub: true,           // Lenis owns the easing — no double-smoothing
      onUpdate: (self) => {
        // Canvas draw: instant, no decode latency
        const idx = Math.min(
          Math.floor(self.progress * FRAME_COUNT),
          FRAME_COUNT - 1
        )
        const img = framesRef.current[idx]
        if (img?.complete && img.naturalWidth) {
          drawFrame(ctx, img, canvas.width, canvas.height)
        }
        // Overlay fade timeline
        tl.progress(self.progress)
      },
    })

    return () => {
      window.removeEventListener('resize', resize)
      st.kill()
      tl.kill()
    }
  }, [ready, reducedMotion])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full h-screen bg-ink"
      aria-label="Hero — Fremont High School"
    >
      {/* Canvas: JPEG frames drawn here — zero video decode latency */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
        style={{ background: `url(/hero/fremont_poster.jpg) center/cover` }}
      />

      {/* Gradient overlay for text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,15,17,0.88)_0%,rgba(14,15,17,0.35)_45%,rgba(14,15,17,0.15)_100%)]"
      />

      {/* Top bar: wordmark + enroll */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8">
        <a href="/" aria-label="Fremont High School home">
          <span className="font-display font-medium text-xl md:text-2xl text-white tracking-tight">
            {site.wordmark}
          </span>
          <span className="block font-mono text-[9px] tracking-[0.18em] text-gold/60 uppercase mt-0.5">
            {site.lockup}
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

      {/* ── Overlay 0: school identity ── */}
      <div
        ref={o0}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
        aria-hidden="true"
      >
        <p className="font-mono text-xs md:text-sm tracking-[0.22em] uppercase text-gold mb-5">
          {hero.eyebrow}
        </p>
        <h1 className="font-display font-medium text-[3.2rem] md:text-[6.5rem] lg:text-[8rem] leading-[0.92] text-white mb-5">
          {hero.headline}
        </h1>
        <p className="font-body text-lg md:text-xl text-white/75 max-w-lg">
          {hero.subline}
        </p>
      </div>

      {/* ── Overlay 1: ethos ── */}
      <div
        ref={o1}
        className="absolute inset-0 z-20 flex items-center justify-center px-8 text-center"
        aria-hidden="true"
      >
        <p className="font-display font-medium text-[2rem] md:text-[3.75rem] leading-tight text-white max-w-3xl">
          {hero.line2}
        </p>
      </div>

      {/* ── Overlay 2: stats ── */}
      <div
        ref={o2}
        className="absolute inset-0 z-20 flex items-center justify-center px-6"
        aria-hidden="true"
      >
        <div className="flex flex-col sm:flex-row gap-10 sm:gap-20 items-center text-center">
          {hero.stats.map((s, i) => (
            <div key={i}>
              <div className="font-display font-medium text-[3.5rem] md:text-[5rem] leading-none text-white">
                {s.value}
              </div>
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold/80 mt-2 max-w-[200px] leading-relaxed">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Overlay 3: CTA + scroll cue ── */}
      <div
        ref={o3}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-6 text-center"
        aria-hidden="true"
      >
        <p className="font-display font-medium text-[2rem] md:text-[3.25rem] text-white">
          {hero.cta}
        </p>
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className="w-8 h-8 text-gold animate-bounce"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
