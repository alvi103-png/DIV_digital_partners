import { m, useReducedMotion, useSpring } from 'motion/react'
import { Icon } from './Icon'
import { useNavIntent } from '../hooks/useNavIntent'

/** Rayo lateral decorativo: se desplaza hacia el enlace del menú que recibe ratón, foco o clic. */
export function Bolt() {
  const { x, y } = useNavIntent()
  const reduced = useReducedMotion()
  const sx = useSpring(x, { stiffness: 120, damping: 14 })
  const sy = useSpring(y, { stiffness: 120, damping: 14 })

  return (
    <m.div
      aria-hidden="true"
      style={reduced ? undefined : { x: sx, y: sy }}
      className="pointer-events-none absolute inset-y-0 left-6 hidden w-12 flex-col items-center lg:flex"
    >
      <span className="w-px flex-1 bg-linear-to-b from-transparent to-on-brand/50" />
      <span className="glass grid size-12 place-items-center rounded-full bg-brand-to text-on-brand">
        <Icon name="zap" className="size-5" />
      </span>
      <span className="w-px flex-1 bg-linear-to-t from-transparent to-on-brand/50" />
    </m.div>
  )
}
