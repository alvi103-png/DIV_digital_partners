import { useMemo, useRef } from 'react'
import type { ReactNode } from 'react'
import { useMotionValue } from 'motion/react'
import { NavIntentContext } from '../hooks/useNavIntent'
import type { NavIntent } from '../hooks/useNavIntent'
import { vectorFor } from '../lib/ui/navIntent'

/** Comparte entre el menú y el rayo lateral hacia dónde apuntar. */
export function NavIntentProvider({ children }: { children: ReactNode }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const value = useMemo<NavIntent>(() => {
    const point: NavIntent['point'] = (direction) => {
      clearTimeout(timer.current)
      const [vx, vy] = vectorFor(direction)
      x.set(vx)
      y.set(vy)
    }
    const pulse: NavIntent['pulse'] = (direction) => {
      point(direction)
      timer.current = setTimeout(() => point(null), 700)
    }
    return { x, y, point, pulse }
  }, [x, y])

  return <NavIntentContext.Provider value={value}>{children}</NavIntentContext.Provider>
}
