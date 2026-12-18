import { describe, expect, it } from 'vitest'
import { es } from '../../i18n/es'
import { validateContact } from './contactForm'

const valid = { nombre: 'Ana', email: 'ana@correo.es', mensaje: 'Hola', privacidad: true }

describe('validateContact', () => {
  it('acepta datos completos', () => {
    expect(validateContact(valid, es.contact.form.errors)).toEqual({})
  })
  it('exige los cuatro campos', () => {
    expect(
      Object.keys(
        validateContact(
          { nombre: ' ', email: '', mensaje: '', privacidad: false },
          es.contact.form.errors,
        ),
      ),
    ).toEqual(['nombre', 'email', 'mensaje', 'privacidad'])
  })
  it('rechaza un correo mal formado', () => {
    expect(
      validateContact({ ...valid, email: 'ana@correo' }, es.contact.form.errors).email,
    ).toMatch(/formato/)
  })
})
