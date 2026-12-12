/**
 * Lógica pura del mazo de tarjetas (sin React ni Motion).
 * Se prueba en deck.test.ts.
 */

export const CARD_MAX_WIDTH = 437
export const CARD_ASPECT = 437 / 560
export const PEEK = 24
export const ROW_GAP = 24
/** Si la carta quedara por debajo de esta fracción de su tamaño, la fila no se despliega (el texto no se leería). */
export const MIN_ROW_SCALE = 0.58
export const SPREAD_START = 0.33
export const SPREAD_END = 0.72
export const THROW_DISTANCE = 100
export const THROW_VELOCITY = 500
/** La carta lanzada sale volando a este múltiplo de su ancho. */
export const THROW_OFFSET = 1.15

export interface DeckLayout {
  cardWidth: number
  peek: number
}

export interface RowLayout {
  /** Ancho de cada carta en la fila. */
  cardWidth: number
  /** Desplazamiento X de cada carta (por índice de hueco) respecto al borde izquierdo del mazo. */
  xs: number[]
}

/** Módulo que acepta negativos: wrap(-1, 3) === 2. */
export function wrap(i: number, n: number): number {
  if (n <= 0) return 0
  return ((i % n) + n) % n
}

/** Profundidad de una carta: 0 es la de delante. */
export function depthOf(index: number, front: number, count: number): number {
  return wrap(index - front, count)
}

/** Dirección del lanzamiento: -1 izquierda, 1 derecha, null si vuelve a su sitio. */
export function throwDirection(offsetX: number, velocityX: number): -1 | 1 | null {
  if (Math.abs(offsetX) > THROW_DISTANCE) return offsetX < 0 ? -1 : 1
  if (
    Math.abs(velocityX) > THROW_VELOCITY &&
    offsetX !== 0 &&
    Math.sign(velocityX) === Math.sign(offsetX)
  ) {
    return offsetX < 0 ? -1 : 1
  }
  return null
}

/** Ancho de carta y cuánto asoma cada carta de atrás para que quepa todo el mazo. */
export function deckLayout(available: number, count: number): DeckLayout {
  const cardWidth = Math.max(0, Math.min(CARD_MAX_WIDTH, available * 0.85))
  if (count <= 1) return { cardWidth, peek: 0 }
  const room = Math.max(0, available - cardWidth) / (count - 1)
  return { cardWidth, peek: Math.floor(Math.min(PEEK, room)) }
}

/**
 * Cartas una al lado de otra, centradas en el contenedor. Cada carta cambia de
 * tamaño de verdad (no se escala), para que el texto siga siendo legible.
 * Devuelve null si habría que reducirlas por debajo de MIN_ROW_SCALE.
 */
export function rowLayout(
  available: number,
  layout: DeckLayout,
  count: number,
): RowLayout | null {
  if (count < 1 || layout.cardWidth <= 0) return null
  const cardWidth = Math.min(
    layout.cardWidth,
    (available - (count - 1) * ROW_GAP) / count,
  )
  if (cardWidth / layout.cardWidth < MIN_ROW_SCALE) return null

  const rowWidth = count * cardWidth + (count - 1) * ROW_GAP
  const rowStart = (available - rowWidth) / 2
  const stackLeft = (available - (layout.cardWidth + (count - 1) * layout.peek)) / 2
  const xs = Array.from(
    { length: count },
    (_, slot) => rowStart + slot * (cardWidth + ROW_GAP) - stackLeft,
  )
  return { cardWidth, xs }
}

/** ¿Debe estar desplegada la fila con este progreso de scroll (0–1)? */
export function isSpreadAt(progress: number): boolean {
  return progress >= SPREAD_START && progress <= SPREAD_END
}
