import { hero } from '../data/content'
import { PillLink } from './PillLink'

/** Un "<" grande con los colores de la marca: dos brazos que se juntan en una punta redondeada. */
function Chevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid meet"
      className="pointer-events-none absolute top-1/2 -right-[30%] h-[120%] -translate-y-1/2 overflow-visible opacity-25 sm:-right-[18%] sm:opacity-50 md:-right-[6%] md:h-[108%] md:opacity-100"
      fill="none"
      strokeWidth="92"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M150 200 L400 400" stroke="var(--accent-to)" />
      <path d="M150 200 L400 0" stroke="var(--accent-from)" />
    </svg>
  )
}

export function Hero() {
  return (
    <section id="inicio" className="px-4 pt-[88px] sm:px-6 md:pt-24">
      <div className="glass page-width-wide relative flex min-h-[34rem] flex-col justify-center overflow-hidden rounded-card bg-linear-to-br from-brand-from/85 to-brand-to/85 px-6 py-16 text-on-brand sm:px-10 md:min-h-[calc(100svh-11rem)] md:px-20 lg:px-24">
        <Chevron />
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[1.02] tracking-[-0.04em] text-balance">
            {hero.title[0]} <span className="text-accent-from">{hero.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-md text-lg opacity-90">{hero.text}</p>
          <PillLink href={hero.cta.href} size="lg" className="mt-9">
            {hero.cta.label}
          </PillLink>
          <p className="mt-5 text-[15px] opacity-80">{hero.note}</p>
        </div>
      </div>
    </section>
  )
}
