import { brand } from '../data/content'

/** Logo en texto (aún no hay logo gráfico). Hereda el color del contenedor. */
export function Wordmark() {
  return (
    <a
      href="#inicio"
      aria-label={`${brand.name} ${brand.suffix}, ir al inicio`}
      className="inline-flex min-h-touch w-fit items-baseline gap-2.5 self-center"
    >
      <b className="text-3xl font-medium tracking-[-0.03em]">{brand.name}</b>
      <span className="hidden text-[15px] opacity-85 sm:inline">{brand.suffix}</span>
    </a>
  )
}
