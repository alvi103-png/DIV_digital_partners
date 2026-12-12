import { LazyMotion, MotionConfig } from 'motion/react'
import type { ReactNode } from 'react'

const loadFeatures = () =>
  import('../lib/motionFeatures').then((module) => module.default)

/**
 * Reduce las animaciones si el dispositivo lo pide y carga las funciones de
 * Motion en un archivo aparte, para no retrasar el primer pintado.
 */
export function LandingMotion({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  )
}
