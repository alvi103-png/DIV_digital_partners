import type { DiagnosticAnswers, DiagnosticErrors } from '../../lib/ui/diagnostic'
import { contact, diagnostic } from '../../data/content'

const control =
  'min-h-touch w-full rounded-control border border-control-border bg-control px-4 py-3 text-base text-fg aria-[invalid=true]:border-info'

type TextKey = 'nombre' | 'email' | 'negocio' | 'telefono' | 'notas'

interface ContactStepProps {
  answers: DiagnosticAnswers
  errors: DiagnosticErrors
  idPrefix: string
  onText: (key: TextKey, value: string) => void
  onPrivacy: (accepted: boolean) => void
}

interface FieldDef {
  key: TextKey
  label: string
  required?: boolean
  type?: string
  autoComplete?: string
  multiline?: boolean
}

const fields: FieldDef[] = [
  { key: 'nombre', label: 'Nombre', required: true, autoComplete: 'name' },
  { key: 'email', label: 'Email', required: true, type: 'email', autoComplete: 'email' },
  { key: 'negocio', label: 'Nombre del negocio o web', autoComplete: 'organization' },
  { key: 'telefono', label: 'Teléfono', type: 'tel', autoComplete: 'tel' },
  { key: 'notas', label: '¿Algo más que debamos saber?', multiline: true },
]

/** Último paso: datos de contacto y aceptación del aviso de privacidad. */
export function ContactStep({
  answers,
  errors,
  idPrefix,
  onText,
  onPrivacy,
}: ContactStepProps) {
  const errorId = (key: string) => `${idPrefix}-${key}-error`
  return (
    <div className="grid gap-4">
      <p className="text-[15px] text-fg-2">{diagnostic.requiredNote}</p>
      {fields.map((f) => {
        const error = errors[f.key]
        const shared = {
          id: `${idPrefix}-${f.key}`,
          name: f.key,
          value: answers[f.key],
          'aria-invalid': !!error,
          'aria-required': f.required,
          'aria-describedby': error ? errorId(f.key) : undefined,
          onChange: (e: { target: { value: string } }) => onText(f.key, e.target.value),
        }
        return (
          <div key={f.key} className="grid gap-1.5 text-[15px]">
            <label htmlFor={`${idPrefix}-${f.key}`}>
              {f.label}
              {f.required && <span aria-hidden="true"> *</span>}
            </label>
            {f.multiline ? (
              <textarea rows={3} className={`${control} resize-y`} {...shared} />
            ) : (
              <input
                className={control}
                type={f.type}
                autoComplete={f.autoComplete}
                {...shared}
              />
            )}
            {error && (
              <span id={errorId(f.key)} className="text-[15px] text-info">
                {error}
              </span>
            )}
          </div>
        )
      })}
      <div className="grid gap-1.5">
        <label className="grid min-h-touch grid-cols-[auto_1fr] items-start gap-3 text-[15px]">
          <input
            name="privacidad"
            type="checkbox"
            checked={answers.privacidad}
            onChange={(e) => onPrivacy(e.target.checked)}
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
    </div>
  )
}
