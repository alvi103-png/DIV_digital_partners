import { hero } from '../data/content'
import { PillLink } from './PillLink'

export function Hero() {
  return (
    <section id="inicio" className="px-3 pt-24 md:pt-28">
      <div className="glass page-width relative flex min-h-[32rem] flex-col items-center justify-center overflow-hidden rounded-card bg-linear-to-br from-brand-from/85 to-brand-to/85 px-6 py-20 text-center text-on-brand md:min-h-[38rem]">
        <h1 className="max-w-3xl text-[clamp(2.5rem,7vw,5rem)] leading-[1.02] tracking-[-0.04em] text-balance">
          {hero.title[0]} <span className="text-accent-from">{hero.title[1]}</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg opacity-90">{hero.text}</p>
        <PillLink href={hero.cta.href} size="lg" className="mt-10">
          {hero.cta.label}
        </PillLink>
        <p className="mt-5 text-[15px] opacity-80">{hero.note}</p>
      </div>
    </section>
  )
}
