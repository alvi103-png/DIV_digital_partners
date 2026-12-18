/** Validación del formulario de contacto. Lógica pura; los mensajes de error vienen del idioma. */
import type { Messages } from '../../i18n/types'

export interface ContactValues {
  nombre: string
  email: string
  mensaje: string
  privacidad: boolean
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(
  v: ContactValues,
  text: Messages['contact']['form']['errors'],
): ContactErrors {
  const errors: ContactErrors = {}
  if (!v.nombre.trim()) errors.nombre = text.nombre
  if (!v.email.trim()) errors.email = text.email
  else if (!EMAIL.test(v.email.trim())) errors.email = text.emailFormat
  if (!v.mensaje.trim()) errors.mensaje = text.mensaje
  if (!v.privacidad) errors.privacidad = text.privacidad
  return errors
}
