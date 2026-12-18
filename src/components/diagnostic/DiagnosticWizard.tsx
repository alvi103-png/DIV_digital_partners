import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { TOTAL_STEPS } from '../../data/diagnostic'
import { useI18n } from '../../i18n/useI18n'
import { submitDiagnostic } from '../../lib/submitDiagnostic'
import { emptyAnswers, toggle, validateStep } from '../../lib/ui/diagnostic'
import type { DiagnosticAnswers, DiagnosticErrors } from '../../lib/ui/diagnostic'
import { PillButton } from '../PillLink'
import { ContactStep } from './ContactStep'
import { DiagnosticResult } from './DiagnosticResult'
import { OptionGroup } from './OptionGroup'

/** Lleva el bloque a la vista; sin animación si la persona lo ha pedido así. */
function scrollToTop(el: HTMLElement | null) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el?.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
}

export function DiagnosticWizard() {
  const { m } = useI18n()
  const diagnostic = m.diagnostic
  const uid = useId()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<DiagnosticAnswers>(emptyAnswers)
  const [errors, setErrors] = useState<DiagnosticErrors>({})
  const [done, setDone] = useState(false)
  const [sent, setSent] = useState(false)
  const [sendError, setSendError] = useState(false)
  const [busy, setBusy] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  // Al abrir y al cambiar de paso, el foco va al título y el bloque se ve entero.
  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    scrollToTop(root.current)
  }, [step, done])

  const current = diagnostic.steps[step]
  const isLast = step === TOTAL_STEPS - 1
  const errorId = (key: string) => `${uid}-${key}-error`

  function update(patch: Partial<DiagnosticAnswers>) {
    setAnswers((a) => ({ ...a, ...patch }))
  }

  function focusFirstError(found: DiagnosticErrors, form: HTMLFormElement) {
    const first = Object.keys(found)[0]
    if (!first) return
    const target = form.querySelector<HTMLElement>(`[name="${first}"]`)
    target?.focus()
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const found = validateStep(step, answers, m)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      focusFirstError(found, form)
      return
    }
    if (!isLast) {
      setStep(step + 1)
      return
    }
    setBusy(true)
    setSendError(false)
    try {
      setSent((await submitDiagnostic(answers)).sent)
      setDone(true)
    } catch {
      setSendError(true)
    } finally {
      setBusy(false)
    }
  }

  function goBack() {
    setErrors({})
    setStep(step - 1)
  }

  function restart() {
    setAnswers(emptyAnswers)
    setErrors({})
    setSent(false)
    setSendError(false)
    setDone(false)
    setStep(0)
  }

  if (done) {
    return (
      <div ref={root} className="scroll-mt-28">
        <DiagnosticResult
          answers={answers}
          sent={sent}
          headingRef={heading}
          onRestart={restart}
        />
      </div>
    )
  }

  if (!current) return null

  return (
    <div ref={root} className="scroll-mt-28">
      <div key={step} className="step-in grid gap-6">
        <div className="grid gap-3">
          {/* Anuncia el paso a quien usa lector de pantalla */}
          <p role="status" className="text-[15px] text-fg">
            {m.ui.stepOf(step + 1, TOTAL_STEPS)}
          </p>
          <div
            aria-hidden="true"
            className="h-1.5 overflow-hidden rounded-full bg-control"
          >
            <div
              className="h-full rounded-full bg-linear-to-r from-accent-from to-accent-to transition-[width]"
              style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
            />
          </div>
        </div>

        <h3
          ref={heading}
          tabIndex={-1}
          className="text-[clamp(1.5rem,3.5vw,2.25rem)] leading-[1.1] tracking-[-0.03em] outline-none"
        >
          {current.title}
        </h3>

        <form noValidate onSubmit={onSubmit} className="grid gap-6">
          {isLast ? (
            <ContactStep
              answers={answers}
              errors={errors}
              idPrefix={uid}
              onText={(key, value) => update({ [key]: value })}
              onPrivacy={(privacidad) => update({ privacidad })}
            />
          ) : (
            current.groups.map((group) => (
              <OptionGroup
                key={group.key}
                group={group}
                value={answers[group.key]}
                error={errors[group.key]}
                errorId={errorId(group.key)}
                onChange={(id) =>
                  update(
                    group.multi
                      ? { [group.key]: toggle(answers[group.key], id) }
                      : { [group.key]: id },
                  )
                }
              />
            ))
          )}

          {sendError && (
            <p role="alert" className="text-[15px] text-info">
              {diagnostic.result.sendError}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            {step > 0 && (
              <PillButton variant="secondary" onClick={goBack}>
                {diagnostic.back}
              </PillButton>
            )}
            <PillButton type="submit" disabled={busy}>
              {isLast ? diagnostic.finish : diagnostic.next}
            </PillButton>
          </div>
        </form>
      </div>
    </div>
  )
}
