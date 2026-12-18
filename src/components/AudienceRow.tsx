import { useI18n } from '../i18n/useI18n'
import { Reveal } from './Reveal'

/** Fila de texto plano con a quién ayuda DIV (sin logos de terceros). */
export function AudienceRow() {
  const { m } = useI18n()
  const audience = m.audience
  return (
    <section aria-labelledby="audience-title" className="px-4 py-14">
      <Reveal className="page-width flex flex-col items-center gap-5 text-center">
        <h2
          id="audience-title"
          className="text-xs font-medium tracking-widest text-fg-2 uppercase"
        >
          {audience.title}
        </h2>
        <ul className="flex flex-wrap justify-center gap-x-10 gap-y-3 text-xl tracking-[-0.01em] text-fg">
          {audience.items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 before:size-1.5 before:rounded-full before:bg-accent opacity-80 transition-opacity hover:opacity-100"
            >
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
