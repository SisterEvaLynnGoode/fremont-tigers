'use client'

import { ReducedMotionGate } from '@/components/shared/ReducedMotionGate'
import { LenisProvider } from '@/components/shared/LenisProvider'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReducedMotionGate>
      <LenisProvider>
        {children}
      </LenisProvider>
    </ReducedMotionGate>
  )
}
