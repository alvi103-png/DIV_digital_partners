import { useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import type { PointerEvent } from 'react'

/**
 * Posición del ratón dentro de un elemento, de -1 a 1 y suavizada con un resorte.
 * Solo reacciona al ratón (no al tacto) y no se mueve con "reducir movimiento".
 */
export function useParallax() {
  const reduced = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 80, damping: 20 })
  const y = useSpring(rawY, { stiffness: 80, damping: 20 })

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || reduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    rawX.set(((e.clientX - rect.left) / rect.width) * 2 - 1)
    rawY.set(((e.clientY - rect.top) / rect.height) * 2 - 1)
  }
  const onPointerLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return { x, y, onPointerMove, onPointerLeave }
}
