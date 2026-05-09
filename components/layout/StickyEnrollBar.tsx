'use client'

import { useEffect, useRef, useState } from 'react'
import { site } from '@/content/copy'

export function StickyEnrollBar() {
  const [visible, setVisible] = useState(false)
  const heroRef = useRef<Element | null>(null)

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) {
      setVisible(true)
      return
    }
    heroRef.current = hero

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      role="complementary"
      aria-label="Enrollment call to action"
      className={`
        fixed bottom-0 left-0 right-0 z-50
        bg-forest
        transition-transform duration-300
        ${visible ? 'translate-y-0' : 'translate-y-full'}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <p className="font-mono text-xs tracking-widest uppercase text-white/70 hidden sm:block">
          Oakland Unified School District
        </p>
        <a
          href={site.enrollUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="
            ml-auto
            bg-gold text-ink
            font-mono text-xs tracking-widest uppercase
            px-5 py-2 rounded-sm
            hover:bg-yellow-300 transition-colors
            focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2
          "
        >
          Enroll at Fremont →
        </a>
      </div>
    </div>
  )
}
