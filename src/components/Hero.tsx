import symbol from '../assets/logos/simbolo-div.svg'
import { sectionIds } from '../data/content'
import { useI18n } from '../i18n/useI18n'
import { requestDiagnostic } from '../lib/openDiagnostic'
import { PillLink } from './PillLink'

/** Símbolo "<" de la marca, grande y recortado por los bordes de la tarjeta. */
function Chevron() {
  return (
    <img
      src={symbol}
      alt=""
      aria-hidden="true"
      width={427}
      height={546}
      draggable={false}
      className="pointer-events-none absolute top-1/2 -right-[12%] h-[104%] w-auto -translate-y-1/2 opacity-25 sm:-right-[6%] sm:opacity-50 md:-right-[3%] md:h-[88%] md:opacity-100"
    />
  )
}

export function Hero() {
  const { m } = useI18n()
  const hero = m.hero
  return (
    <section id="inicio" className="px-[clamp(16px,4vw,48px)] pt-[100px]">
      <div className="glass page-width-wide relative flex min-h-[34rem] flex-col justify-center overflow-hidden rounded-card bg-linear-to-br from-brand-from/85 to-brand-to/85 px-[clamp(24px,5vw,64px)] py-16 text-on-brand md:min-h-[600px]">
        <Chevron />
        <div className="relative z-10 max-w-[620px]">
          <h1 className="text-[clamp(40px,6.2vw,76px)] leading-[1.02] tracking-[-0.04em] text-balance">
            {hero.title[0]} <span className="text-accent-from">{hero.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-md text-lg opacity-90">{hero.text}</p>
          <PillLink
            // Sin JavaScript sigue siendo un enlace a la sección del diagnóstico.
            href={`#${sectionIds.diagnostic}`}
            onClick={(e) => {
              e.preventDefault()
              requestDiagnostic()
            }}
            size="lg"
            className="mt-9"
          >
            {hero.cta}
          </PillLink>
          <p className="mt-5 text-[15px] opacity-80">{hero.note}</p>
        </div>
      </div>
    </section>
  )
}
