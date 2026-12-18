import { useI18n } from '../i18n/useI18n'
import { Reveal } from './Reveal'

/** Frase destacada, sin cifras. */
export function Highlight() {
  const { highlight } = useI18n().m
  return (
    <section className="px-4 py-20 md:py-28">
      <Reveal className="mx-auto max-w-5xl">
        <p className="text-center text-[clamp(2rem,6vw,4rem)] leading-[1.05] tracking-[-0.04em] text-balance">
          {highlight.plain} <span className="text-accent">{highlight.accent}</span>
        </p>
      </Reveal>
    </section>
  )
}
