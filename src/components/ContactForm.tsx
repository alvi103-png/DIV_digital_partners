import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { contact } from '../data/content'
import { validateContact } from '../lib/ui/contactForm'
import type { ContactErrors, ContactValues } from '../lib/ui/contactForm'
import { PillButton } from './PillLink'

const initial: ContactValues = { nombre: '', email: '', mensaje: '', privacidad: false }

const control =
  'min-h-touch w-full rounded-control border border-line bg-control px-4 py-3 text-base text-fg aria-[invalid=true]:border-info'

interface FieldProps {
  name: 'nombre' | 'email' | 'mensaje'
  label: string
  value: string
  error?: string
  errorId: string
  onChange: (value: string) => void
  type?: string
  autoComplete?: string
  multiline?: boolean
}

/** Etiqueta, control y mensaje de error de un campo de texto. */
function Field({
  name,
  label,
  value,
  error,
  errorId,
  onChange,
  multiline,
  ...input
}: FieldProps) {
  const shared = {
    name,
    value,
    'aria-invalid': !!error,
    'aria-describedby': error ? errorId : undefined,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
  }
  return (
    <label className="grid gap-1.5 text-[15px]">
      {label}
      {multiline ? (
        <textarea rows={3} className={`${control} resize-y`} {...shared} />
      ) : (
        <input className={control} {...input} {...shared} />
      )}
      {error && (
        <span id={errorId} className="text-[15px] text-info">
          {error}
        </span>
      )}
    </label>
  )
}

export function ContactForm() {
  const uid = useId()
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [sent, setSent] = useState(false)

  const set = <K extends keyof ContactValues>(key: K, value: ContactValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }))
    setSent(false)
  }
  const errorId = (key: keyof ContactValues) => `${uid}-${key}-error`
  const text = (key: 'nombre' | 'email' | 'mensaje') => ({
    name: key,
    value: values[key],
    error: errors[key],
    errorId: errorId(key),
    onChange: (value: string) => set(key, value),
  })

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      const target = e.currentTarget.elements.namedItem(first)
      if (target instanceof HTMLElement) target.focus()
      return
    }
    // Aquí se conectará el envío real cuando haya dominio y correo (tarea T17).
    setSent(true)
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-4">
      <Field label="Nombre" autoComplete="name" {...text('nombre')} />
      <Field label="Email" type="email" autoComplete="email" {...text('email')} />
      <Field label="Mensaje breve" multiline {...text('mensaje')} />
      <div className="grid gap-1.5">
        <label className="grid grid-cols-[auto_1fr] items-start gap-3 text-[15px]">
          <input
            name="privacidad"
            type="checkbox"
            checked={values.privacidad}
            onChange={(e) => set('privacidad', e.target.checked)}
            aria-invalid={!!errors.privacidad}
            aria-describedby={errors.privacidad ? errorId('privacidad') : undefined}
            className="mt-0.5 size-5 accent-accent"
          />
          <span>{contact.form.privacy}</span>
        </label>
        {errors.privacidad && (
          <span id={errorId('privacidad')} className="text-[15px] text-info">
            {errors.privacidad}
          </span>
        )}
      </div>
      <PillButton type="submit" className="justify-self-start">
        {contact.form.submit}
      </PillButton>
      <output className="min-h-[1.6em] text-[15px] text-info">
        {sent ? contact.form.notConnected : ''}
      </output>
    </form>
  )
}
