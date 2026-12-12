import { useInView, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { deckLayout, isSpreadAt, rowLayout, wrap } from '../lib/ui/deck'
import { useElementWidth } from './useElementWidth'

export const STAGGER = 0.08

export interface Flight {
  index: number
  dir: 1 | -1
}

/** Estado del mazo: carta de delante, lanzamiento, reparto inicial, despliegue en fila y teclado. */
export function useDeck(count: number) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion() ?? false
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const available = useElementWidth(ref, 1000)

  const [front, setFront] = useState(0)
  const [flight, setFlight] = useState<Flight | null>(null)
  const [dealt, setDealt] = useState(false)
  const [wantsSpread, setWantsSpread] = useState(false)

  // Tras el primer reparto, los movimientos ya no llevan retraso.
  useEffect(() => {
    if (!inView) return
    const id = setTimeout(() => setDealt(true), (count * STAGGER + 0.6) * 1000)
    return () => clearTimeout(id)
  }, [inView, count])

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setWantsSpread(isSpreadAt(v)))

  const layout = deckLayout(available, count)
  const row = rowLayout(available, layout, count)
  // Mientras está desplegada se desactivan puntos, arrastre y clics.
  const spread = wantsSpread && !reduced && row !== null
  const busy = spread || flight !== null

  const next = useCallback(() => {
    if (!busy) setFlight({ index: front, dir: 1 })
  }, [busy, front])
  const prev = useCallback(() => {
    if (!busy) setFront((f) => wrap(f - 1, count))
  }, [busy, count])
  const goTo = useCallback(
    (i: number) => {
      if (!busy) setFront(i)
    },
    [busy],
  )
  const throwCard = useCallback(
    (index: number, dir: 1 | -1) => setFlight({ index, dir }),
    [],
  )
  /** La carta lanzada ya salió volando: pasa al fondo del mazo. */
  const landed = useCallback(() => {
    setFlight((current) => {
      if (current) setFront((f) => wrap(f + 1, count))
      return null
    })
  }, [count])

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    if (e.key === 'ArrowRight') next()
    else prev()
  }

  return {
    ref,
    reduced,
    inView,
    dealt,
    front,
    flight,
    spread,
    layout,
    row,
    goTo,
    throwCard,
    landed,
    onKeyDown,
  }
}
