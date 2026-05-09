'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './ReducedMotionGate'

gsap.registerPlugin(ScrollTrigger)

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      syncTouch: true,
    })

    // Tell ScrollTrigger to update whenever Lenis moves the scroll position.
    // This is the critical sync — without it GSAP reads native scroll while
    // Lenis is still easing, causing the two to fight each other.
    lenis.on('scroll', ScrollTrigger.update)

    // Drive Lenis from the GSAP ticker so both share one clock and one RAF loop.
    // lagSmoothing(0) prevents GSAP from skipping frames after tab focus events.
    gsap.ticker.lagSmoothing(0)
    const onTick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(onTick)

    return () => {
      gsap.ticker.remove(onTick)
      lenis.destroy()
    }
  }, [reducedMotion])

  return <>{children}</>
}
