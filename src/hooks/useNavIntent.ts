import { createContext, useContext } from 'react'
import type { MotionValue } from 'motion/react'
import type { NavDirection } from '../lib/ui/navIntent'

export interface NavIntent {
  x: MotionValue<number>
  y: MotionValue<number>
  /** Hacia dónde mira el rayo; null lo devuelve al centro. */
  point: (direction: NavDirection | null) => void
  /** Para el clic: apunta y vuelve al centro pasado un momento (pantallas táctiles). */
  pulse: (direction: NavDirection) => void
}

export const NavIntentContext = createContext<NavIntent | null>(null)

export function useNavIntent(): NavIntent {
  const value = useContext(NavIntentContext)
  if (!value) throw new Error('useNavIntent necesita NavIntentProvider')
  return value
}
