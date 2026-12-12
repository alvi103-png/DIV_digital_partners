/** Hacia dónde mira el rayo lateral según el enlace del menú. Lógica pura. */
export type NavDirection = 'left' | 'up' | 'right' | 'down'

export const NAV_OFFSET = 18

const DIRECTIONS: NavDirection[] = ['left', 'up', 'right', 'down']

const VECTORS: Record<NavDirection, [number, number]> = {
  left: [-NAV_OFFSET, 0],
  up: [0, -NAV_OFFSET],
  right: [NAV_OFFSET, 0],
  down: [0, NAV_OFFSET],
}

/** Una dirección distinta por enlace: izquierda, arriba, derecha, abajo, y vuelta a empezar. */
export function directionForIndex(index: number): NavDirection {
  return DIRECTIONS[index % DIRECTIONS.length]
}

/** Desplazamiento [x, y] del rayo; null lo devuelve al centro. */
export function vectorFor(direction: NavDirection | null): [number, number] {
  return direction ? VECTORS[direction] : [0, 0]
}
