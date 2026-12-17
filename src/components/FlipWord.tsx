import { AnimatePresence, m, useReducedMotion } from 'motion/react'

/**
 * Palabra que se voltea entera al cambiar, como las pantallas de un aeropuerto.
 * Las dos palabras reservan el mismo hueco para que el título no se mueva.
 */
export function FlipWord({
  words,
  index,
  delay = 0,
  align = 'left',
}: {
  words: [string, string]
  /** 0 muestra la primera palabra, 1 la segunda. */
  index: 0 | 1
  /** Segundos de retraso, para que dos huecos no giren a la vez. */
  delay?: number
  /** Hacia qué lado se pega la palabra dentro de su hueco (la más corta deja espacio al otro). */
  align?: 'left' | 'right'
}) {
  const reduced = useReducedMotion()
  const half = { duration: 0.28, ease: 'easeIn' as const, delay }

  return (
    <span
      className={`relative inline-grid overflow-hidden px-[0.04em] [perspective:900px] ${align === 'right' ? 'text-right' : 'text-left'}`}
    >
      {words.map((word) => (
        <span key={word} aria-hidden="true" className="invisible col-start-1 row-start-1">
          {word}
        </span>
      ))}
      <AnimatePresence initial={false} mode="wait">
        <m.span
          key={words[index]}
          aria-hidden="true"
          className="col-start-1 row-start-1 [backface-visibility:hidden]"
          initial={reduced ? false : { rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1, transition: { ...half, ease: 'easeOut' } }}
          exit={reduced ? undefined : { rotateX: 90, opacity: 0, transition: half }}
        >
          {words[index]}
        </m.span>
      </AnimatePresence>
    </span>
  )
}
