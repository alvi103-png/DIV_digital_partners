import { describe, expect, it } from 'vitest'
import { directionForIndex, vectorFor } from './navIntent'

describe('directionForIndex', () => {
  it('reparte izquierda, arriba, derecha, abajo y da la vuelta', () => {
    expect([0, 1, 2, 3, 4].map(directionForIndex)).toEqual([
      'left',
      'up',
      'right',
      'down',
      'left',
    ])
  })
})

describe('vectorFor', () => {
  it('desplaza ±18 px en cada dirección', () => {
    expect(vectorFor('left')).toEqual([-18, 0])
    expect(vectorFor('up')).toEqual([0, -18])
    expect(vectorFor('right')).toEqual([18, 0])
    expect(vectorFor('down')).toEqual([0, 18])
  })
  it('null vuelve al centro', () => {
    expect(vectorFor(null)).toEqual([0, 0])
  })
})
