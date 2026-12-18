import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { useI18n } from '../i18n/useI18n'
import { validateContact } from '../lib/ui/contactForm'
import type { ContactErrors, ContactValues } from '../lib/ui/contactForm'
import { PillButton } from './PillLink'

const initial: ContactValues = { nombre: '', email: '', mensaje: '', privacidad: false }

const control =
  'min-h-touch w-full rounded-control border border-control-border bg-control px-4 py-3 text-base text-fg aria-[invalid=true]:border-info'

interface FieldProps {
  name: 'nombre' | 'email' | 'mensaje'
  label: string
  value: string
  error?: string
  errorId: string
  inputId: string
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
  inputId,
  onChange,
  multiline,
  ...input
}: FieldProps) {
  const shared = {
    id: inputId,
    name,
    'aria-required': true,
    value,
    'aria-invalid': !!error,
    'aria-describedby': error ? errorId : undefined,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
  }
  return (
    <div className="grid gap-1.5 text-[15px]">
      <label htmlFor={inputId}>
        {label}
        <span aria-hidden="true"> *</span>
      </label>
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
    </div>
  )
}

export function ContactForm() {
  const { m } = useI18n()
  const contact = m.contact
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
    inputId: `${uid}-${key}`,
    onChange: (value: string) => set(key, value),
  })

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const found = validateContact(values, contact.form.errors)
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
      <p className="text-[15px] text-fg-2">{m.diagnostic.requiredNote}</p>
      <Field label={contact.form.nombre} autoComplete="name" {...text('nombre')} />
      <Field
        label={contact.form.email}
        type="email"
        autoComplete="email"
        {...text('email')}
      />
      <Field label={contact.form.mensaje} multiline {...text('mensaje')} />
      <div className="grid gap-1.5">
        <label className="grid grid-cols-[auto_1fr] items-start gap-3 text-[15px]">
          <input
            name="privacidad"
            type="checkbox"
            checked={values.privacidad}
            onChange={(e) => set('privacidad', e.target.checked)}
            aria-required="true"
            aria-invalid={!!errors.privacidad}
            aria-describedby={errors.privacidad ? errorId('privacidad') : undefined}
            className="mt-px size-6 accent-accent"
          />
          <span>
            {contact.form.privacy} <span aria-hidden="true">*</span>
          </span>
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
