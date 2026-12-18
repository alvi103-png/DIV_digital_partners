import type { Ref } from 'react'
import type { Messages } from '../../i18n/types'
import { useI18n } from '../../i18n/useI18n'
import { recommend, summarize } from '../../lib/ui/diagnostic'
import type { DiagnosticAnswers } from '../../lib/ui/diagnostic'
import { PillButton } from '../PillLink'

interface DiagnosticResultProps {
  answers: DiagnosticAnswers
  /** `true` cuando el envío real esté conectado (T17). */
  sent: boolean
  headingRef: Ref<HTMLHeadingElement>
  onRestart: () => void
}

/** Nombre del servicio tal como aparece en el catálogo de la web. */
function serviceName(m: Messages, id: string): string {
  return m.features.servicios.cards?.[id]?.title.join(' ') ?? id
}

/** Pantalla final: recomendaciones, resumen de respuestas y cierre. */
export function DiagnosticResult({
  answers,
  sent,
  headingRef,
  onRestart,
}: DiagnosticResultProps) {
  const { m } = useI18n()
  const copy = m.diagnostic.result
  return (
    <div className="step-in grid gap-8">
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="text-[clamp(1.5rem,3.5vw,2.25rem)] leading-[1.1] tracking-[-0.03em] outline-none"
      >
        {copy.title(answers.nombre.trim())}
      </h3>

      <section aria-labelledby="diag-reco" className="grid gap-4">
        <h4 id="diag-reco" className="text-lg font-medium">
          {copy.recommendations}
        </h4>
        <ul className="grid gap-3 md:grid-cols-2">
          {recommend(answers, m).map((r) => (
            <li
              key={r.service}
              className="rounded-control border border-line bg-control p-5"
            >
              <p className="text-lg font-medium text-accent">
                {serviceName(m, r.service)}
              </p>
              <p className="mt-1 text-[15px] text-fg-2">{r.why}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="diag-summary" className="grid gap-4">
        <h4 id="diag-summary" className="text-lg font-medium">
          {copy.summary}
        </h4>
        <dl className="grid gap-x-6 gap-y-3 text-[15px] sm:grid-cols-[minmax(0,14rem)_1fr]">
          {summarize(answers, m).map((row) => (
            <div key={row.label} className="contents">
              <dt className="text-fg-2">{row.label}</dt>
              <dd className="min-w-0 break-words">{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="grid gap-3">
        {!sent && (
          <output className="block text-[15px] text-info">{copy.notConnected}</output>
        )}
        <p className="text-lg">{copy.closing}</p>
      </div>

      <PillButton variant="secondary" onClick={onRestart} className="justify-self-start">
        {m.diagnostic.restart}
      </PillButton>
    </div>
  )
}
