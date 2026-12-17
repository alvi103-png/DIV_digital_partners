import logo from '../assets/logos/div-horizontal-negativo.svg'
import { brand } from '../data/content'

/** Logo horizontal de DIV con el nombre (versión para fondo oscuro). */
export function Wordmark({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <a
      href="#inicio"
      aria-label={`${brand.name} ${brand.suffix}, ir al inicio`}
      className="inline-flex min-h-touch w-fit items-center self-center"
    >
      <img
        src={logo}
        alt=""
        className={size === 'lg' ? 'h-11 w-auto' : 'h-[38px] w-auto'}
        draggable={false}
      />
    </a>
  )
}
