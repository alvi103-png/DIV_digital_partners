import { useReducedMotion } from 'motion/react'
import { useEffect } from 'react'

/** Desplazamiento suave con Lenis. Se carga cuando el navegador está libre y no se usa con "reducir movimiento". */
export function SmoothScroll() {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    let destroy: (() => void) | undefined
    let cancelled = false

    const start = async () => {
      const [{ default: Lenis }] = await Promise.all([
        import('lenis'),
        import('lenis/dist/lenis.css'),
      ])
      if (cancelled) return
      // El offset deja libre la barra fija al saltar a un ancla.
      const lenis = new Lenis({ autoRaf: true, anchors: { offset: -96 } })
      destroy = () => lenis.destroy()
    }

    const idle =
      'requestIdleCallback' in window
        ? window.requestIdleCallback
        : (cb: () => void) => setTimeout(cb, 200)
    const cancel =
      'cancelIdleCallback' in window ? window.cancelIdleCallback : clearTimeout
    const handle = idle(() => void start())

    return () => {
      cancelled = true
      cancel(handle as number)
      destroy?.()
    }
  }, [reduced])

  return null
}
