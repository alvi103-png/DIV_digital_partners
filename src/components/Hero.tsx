import { hero } from '../data/content'
import { PillLink } from './PillLink'

/** Un "<" grande con los colores de la marca: dos brazos que se juntan en una punta redondeada. */
function Chevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid meet"
      className="pointer-events-none absolute top-1/2 -right-[30%] h-[120%] -translate-y-1/2 overflow-visible opacity-25 sm:-right-[18%] sm:opacity-50 md:-right-[4%] md:h-[104%] md:opacity-100"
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
    <section id="inicio" className="px-[clamp(16px,4vw,48px)] pt-[100px]">
      <div className="glass page-width-wide relative flex min-h-[34rem] flex-col justify-center overflow-hidden rounded-card bg-linear-to-br from-brand-from/85 to-brand-to/85 px-[clamp(24px,5vw,64px)] py-16 text-on-brand md:min-h-[600px]">
        <Chevron />
        <div className="relative z-10 max-w-[620px]">
          <h1 className="text-[clamp(40px,6.2vw,76px)] leading-[1.02] tracking-[-0.04em] text-balance">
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
