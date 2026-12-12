import { describe, expect, it } from 'vitest'
import { validateContact } from './contactForm'

const valid = { nombre: 'Ana', email: 'ana@correo.es', mensaje: 'Hola', privacidad: true }

describe('validateContact', () => {
  it('acepta datos completos', () => {
    expect(validateContact(valid)).toEqual({})
  })
  it('exige los cuatro campos', () => {
    expect(
      Object.keys(
        validateContact({ nombre: ' ', email: '', mensaje: '', privacidad: false }),
      ),
    ).toEqual(['nombre', 'email', 'mensaje', 'privacidad'])
  })
  it('rechaza un correo mal formado', () => {
    expect(validateContact({ ...valid, email: 'ana@correo' }).email).toMatch(/formato/)
  })
})
