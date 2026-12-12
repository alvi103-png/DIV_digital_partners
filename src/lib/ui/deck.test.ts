import { describe, expect, it } from 'vitest'
import { deckLayout, depthOf, isSpreadAt, rowLayout, throwDirection, wrap } from './deck'

describe('wrap', () => {
  it('da la vuelta en los dos sentidos', () => {
    expect(wrap(0, 3)).toBe(0)
    expect(wrap(3, 3)).toBe(0)
    expect(wrap(4, 3)).toBe(1)
    expect(wrap(-1, 3)).toBe(2)
    expect(wrap(-4, 3)).toBe(2)
  })
  it('no falla con n = 0', () => {
    expect(wrap(5, 0)).toBe(0)
  })
})

describe('depthOf', () => {
  it('la carta de delante tiene profundidad 0', () => {
    expect(depthOf(1, 1, 3)).toBe(0)
  })
  it('las demás se ordenan detrás, con vuelta', () => {
    expect([0, 1, 2].map((i) => depthOf(i, 1, 3))).toEqual([2, 0, 1])
    expect([0, 1, 2, 3].map((i) => depthOf(i, 3, 4))).toEqual([1, 2, 3, 0])
  })
})

describe('throwDirection', () => {
  it('lanza si el desplazamiento supera 100 px', () => {
    expect(throwDirection(101, 0)).toBe(1)
    expect(throwDirection(-101, 0)).toBe(-1)
  })
  it('no lanza con 100 px exactos y sin velocidad', () => {
    expect(throwDirection(100, 0)).toBeNull()
    expect(throwDirection(-40, 100)).toBeNull()
  })
  it('lanza con un flick de más de 500 px/s en la misma dirección', () => {
    expect(throwDirection(30, 600)).toBe(1)
    expect(throwDirection(-30, -600)).toBe(-1)
  })
  it('ignora un flick en dirección contraria o sin desplazamiento', () => {
    expect(throwDirection(30, -600)).toBeNull()
    expect(throwDirection(0, 900)).toBeNull()
  })
  it('exige más de 500 px/s', () => {
    expect(throwDirection(30, 500)).toBeNull()
  })
})

describe('deckLayout', () => {
  it('en escritorio: 437 px y peek de 24', () => {
    expect(deckLayout(1100, 3)).toEqual({ cardWidth: 437, peek: 24 })
  })
  it('en móvil la carta mide el 85 % de lo disponible', () => {
    const { cardWidth } = deckLayout(300, 3)
    expect(cardWidth).toBeCloseTo(255)
  })
  it('reduce el peek para que quepa todo el mazo', () => {
    const { cardWidth, peek } = deckLayout(300, 5)
    expect(peek).toBeLessThan(24)
    expect(cardWidth + 4 * peek).toBeLessThanOrEqual(300)
  })
  it('una sola carta no asoma nada', () => {
    expect(deckLayout(500, 1).peek).toBe(0)
  })
})

describe('rowLayout', () => {
  it('devuelve null si las cartas quedarían demasiado pequeñas (móvil)', () => {
    expect(rowLayout(360, deckLayout(360, 3), 3)).toBeNull()
  })
  it('devuelve null si se leería mal (cuatro cartas en 1000 px)', () => {
    expect(rowLayout(1000, deckLayout(1000, 4), 4)).toBeNull()
  })
  it('mantiene el tamaño completo si caben', () => {
    const row = rowLayout(1600, deckLayout(1600, 3), 3)
    expect(row?.cardWidth).toBe(437)
  })
  it('reduce el ancho de verdad (sin escalar) y deja 24 px entre cartas', () => {
    const layout = deckLayout(1152, 4)
    const row = rowLayout(1152, layout, 4)!
    expect(row).not.toBeNull()
    expect(row.cardWidth).toBeLessThan(layout.cardWidth)
    expect(row.cardWidth).toBeGreaterThanOrEqual(0.58 * layout.cardWidth)
    expect(row.xs[1] - row.xs[0]).toBeCloseTo(row.cardWidth + 24)
    expect(row.xs[3] - row.xs[2]).toBeCloseTo(row.cardWidth + 24)
  })
  it('la fila queda centrada', () => {
    const layout = deckLayout(1152, 3)
    const row = rowLayout(1152, layout, 3)!
    const stackLeft = (1152 - (layout.cardWidth + 2 * layout.peek)) / 2
    const first = stackLeft + row.xs[0]
    const lastRight = stackLeft + row.xs[2] + row.cardWidth
    expect(first).toBeCloseTo(1152 - lastRight)
  })
})

describe('isSpreadAt', () => {
  it('solo entre 0,33 y 0,72', () => {
    expect(isSpreadAt(0.2)).toBe(false)
    expect(isSpreadAt(0.33)).toBe(true)
    expect(isSpreadAt(0.5)).toBe(true)
    expect(isSpreadAt(0.72)).toBe(true)
    expect(isSpreadAt(0.8)).toBe(false)
  })
})
