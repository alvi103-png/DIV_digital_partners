import { useEffect, useRef, useState } from 'react'
import { sectionIds } from '../../data/content'
import { useI18n } from '../../i18n/useI18n'
import { OPEN_DIAGNOSTIC_EVENT } from '../../lib/openDiagnostic'
import { PillButton } from '../PillLink'
import { Reveal } from '../Reveal'
import { DiagnosticWizard } from './DiagnosticWizard'

/** Bloque del diagnóstico digital: invitación y, al pulsar, el cuestionario ahí mismo. */
export function DiagnosticSection() {
  const { diagnostic } = useI18n().m
  const [open, setOpen] = useState(false)
  const section = useRef<HTMLElement>(null)
  const isOpen = useRef(false)
  useEffect(() => {
    isOpen.current = open
  }, [open])

  // Otros botones de la web (el de la portada) piden abrir el cuestionario.
  useEffect(() => {
    const onRequest = () => {
      if (!isOpen.current) {
        // El cuestionario recién abierto se lleva a la vista y enfoca su título solo.
        setOpen(true)
        return
      }
      // Ya estaba abierto: se vuelve a él sin borrar lo respondido.
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      section.current?.scrollIntoView({
        block: 'start',
        behavior: reduce ? 'auto' : 'smooth',
      })
      section.current?.querySelector<HTMLElement>('h3')?.focus({ preventScroll: true })
    }
    window.addEventListener(OPEN_DIAGNOSTIC_EVENT, onRequest)
    return () => window.removeEventListener(OPEN_DIAGNOSTIC_EVENT, onRequest)
  }, [])

  return (
    <section
      ref={section}
      id={sectionIds.diagnostic}
      className="scroll-mt-28 px-4 py-12 md:py-16"
    >
      <div className="page-width relative isolate">
        {/*
          Halos de color detrás del cristal. Cada uno es un círculo cuyo degradado
          se apaga del todo antes del borde de su caja ("closest-side"): así no se
          ve ninguna esquina ni corte recto.
        */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-0 -z-10 size-[26rem] max-w-full opacity-20 md:opacity-40 bg-[radial-gradient(closest-side,var(--blob-2),transparent)] md:-left-12"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 -bottom-16 -z-10 size-[28rem] max-w-full opacity-20 md:opacity-40 bg-[radial-gradient(closest-side,var(--blob-3),transparent)] md:-right-12"
        />
        <Reveal className="glass mx-auto max-w-3xl rounded-card p-8 md:p-12">
          {open ? (
            <>
              {/* El título visible se cambia por el cuestionario; este mantiene el orden de encabezados (h2 → h3). */}
              <h2 className="sr-only">{diagnostic.title}</h2>
              <DiagnosticWizard />
            </>
          ) : (
            <div className="grid justify-items-start gap-5">
              <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] tracking-[-0.035em]">
                {diagnostic.title}
              </h2>
              <p className="text-lg text-fg">{diagnostic.text}</p>
              <PillButton size="lg" onClick={() => setOpen(true)}>
                {diagnostic.cta}
              </PillButton>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
