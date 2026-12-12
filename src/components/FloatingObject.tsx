import { m, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import type { ReactNode } from 'react'

interface Props {
  /** Cuántos píxeles sigue al ratón. */
  depth: number
  /** Retraso del movimiento de flotar, en segundos. */
  delay: number
  mouseX: MotionValue<number>
  mouseY: MotionValue<number>
  className: string
  children: ReactNode
}

/** Dos capas: la exterior sigue al ratón (parallax) y la interior flota para siempre. */
export function FloatingObject({
  depth,
  delay,
  mouseX,
  mouseY,
  className,
  children,
}: Props) {
  const x = useTransform(mouseX, (v) => v * depth)
  const y = useTransform(mouseY, (v) => v * depth)
  return (
    <m.div style={{ x, y }} className={`absolute ${className}`}>
      <m.div
        animate={{ x: [0, 6, 0], y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay }}
      >
        {children}
      </m.div>
    </m.div>
  )
}
