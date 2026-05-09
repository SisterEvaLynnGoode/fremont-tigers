import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollScrubOptions {
  videoEl: HTMLVideoElement
  containerEl: HTMLElement
  pinDuration?: string // e.g. "+=400%"
}

export function initScrollScrub({
  videoEl,
  containerEl,
  pinDuration = '+=400%',
}: ScrollScrubOptions) {
  let targetTime = 0
  let currentTime = 0
  let rafId = 0
  let isRunning = false

  function tick() {
    if (!isRunning) return
    const delta = targetTime - currentTime
    if (Math.abs(delta) > 0.001) {
      currentTime += delta * 0.1
      videoEl.currentTime = currentTime
    }
    rafId = requestAnimationFrame(tick)
  }

  function onLoaded() {
    isRunning = true
    rafId = requestAnimationFrame(tick)
  }

  videoEl.addEventListener('loadedmetadata', onLoaded)

  const trigger = ScrollTrigger.create({
    trigger: containerEl,
    start: 'top top',
    end: pinDuration,
    pin: true,
    scrub: true,
    onUpdate: (self) => {
      targetTime = self.progress * (videoEl.duration || 10)
    },
  })

  return function cleanup() {
    isRunning = false
    cancelAnimationFrame(rafId)
    videoEl.removeEventListener('loadedmetadata', onLoaded)
    trigger.kill()
  }
}
