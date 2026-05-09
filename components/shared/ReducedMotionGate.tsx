'use client'

import { createContext, useContext, useEffect, useState } from 'react'

interface MotionContextValue {
  reducedMotion: boolean
}

const MotionContext = createContext<MotionContextValue>({ reducedMotion: false })

export function ReducedMotionGate({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return (
    <MotionContext.Provider value={{ reducedMotion }}>
      {children}
    </MotionContext.Provider>
  )
}

export function useReducedMotion() {
  return useContext(MotionContext).reducedMotion
}
