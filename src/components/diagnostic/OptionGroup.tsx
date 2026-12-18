import type { Group } from '../../data/diagnostic'
import { useI18n } from '../../i18n/useI18n'

interface OptionGroupProps {
  group: Group
  /** Un id si es de respuesta única; varios si es de respuesta múltiple. */
  value: string | string[]
  error?: string
  errorId: string
  onChange: (id: string) => void
}

/** Pregunta con opciones: fieldset y legend con radios o casillas reales. */
export function OptionGroup({
  group,
  value,
  error,
  errorId,
  onChange,
}: OptionGroupProps) {
  const { m } = useI18n()
  const type = group.multi ? 'checkbox' : 'radio'
  const checked = (id: string) =>
    Array.isArray(value) ? value.includes(id) : value === id
  return (
    <fieldset className="min-w-0">
      <legend className={group.hideLegend ? 'sr-only' : 'mb-3 text-base font-medium'}>
        {group.legend}
        {!group.required && (
          <span className="font-normal text-fg-2"> {m.ui.optional}</span>
        )}
      </legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {group.options.map((option) => (
          <label
            key={option.id}
            className="flex min-h-touch cursor-pointer items-center gap-3 rounded-control border border-control-border bg-control px-4 py-2.5 text-[15px] transition hover:bg-hover has-[:checked]:border-accent has-[:checked]:bg-hover"
          >
            <input
              type={type}
              name={group.key}
              value={option.id}
              checked={checked(option.id)}
              onChange={() => onChange(option.id)}
              aria-describedby={error ? errorId : undefined}
              className="size-5 shrink-0 accent-accent"
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className="mt-2 text-[15px] text-info">
          {error}
        </p>
      )}
    </fieldset>
  )
}
