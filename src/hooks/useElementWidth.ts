import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

/** Ancho actual de un elemento, con ResizeObserver. `initial` es el valor antes de medir (y en el servidor). */
export function useElementWidth(
  ref: RefObject<HTMLElement | null>,
  initial: number,
): number {
  const [width, setWidth] = useState(initial)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])
  return width
}
