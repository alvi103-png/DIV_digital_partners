/** Validación del formulario de contacto. Lógica pura. */
export interface ContactValues {
  nombre: string
  email: string
  mensaje: string
  privacidad: boolean
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(v: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (!v.nombre.trim()) errors.nombre = 'Escribe tu nombre.'
  if (!v.email.trim()) errors.email = 'Escribe tu correo electrónico.'
  else if (!EMAIL.test(v.email.trim()))
    errors.email = 'Revisa el correo: debe tener el formato nombre@dominio.com.'
  if (!v.mensaje.trim()) errors.mensaje = 'Cuéntanos brevemente qué necesitas.'
  if (!v.privacidad)
    errors.privacidad = 'Para escribirnos, acepta el aviso de privacidad.'
  return errors
}
