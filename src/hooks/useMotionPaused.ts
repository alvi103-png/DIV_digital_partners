import { useCallback, useSyncExternalStore } from 'react'

const KEY = 'div-motion-paused'
const listeners = new Set<() => void>()
/** Respaldo si no hay almacenamiento: la pausa dura hasta recargar. */
let memory = false

function read(): boolean {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return memory
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/**
 * Pausa elegida por la persona para las animaciones que no paran (carrusel y nombres).
 * Se recuerda entre visitas; en el servidor y en la primera pintura vale `false`.
 */
export function useMotionPaused(): [boolean, () => void] {
  const paused = useSyncExternalStore(subscribe, read, () => false)

  const toggle = useCallback(() => {
    const next = !read()
    memory = next
    try {
      localStorage.setItem(KEY, next ? '1' : '0')
    } catch {
      /* sin almacenamiento */
    }
    listeners.forEach((listener) => listener())
  }, [])

  return [paused, toggle]
}
