import logo from '../assets/logos/div-logo.svg'
import { brand } from '../data/content'

/** Logo gráfico de DIV con el nombre al lado. */
export function Wordmark({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const big = size === 'lg'
  return (
    <a
      href="#inicio"
      aria-label={`${brand.name} ${brand.suffix}, ir al inicio`}
      className="inline-flex min-h-touch w-fit items-center gap-3 self-center"
    >
      <img
        src={logo}
        alt=""
        className={big ? 'h-10 w-[82px]' : 'h-[34px] w-[70px]'}
        draggable={false}
      />
      <span
        className={`${big ? 'text-lg' : 'text-[17px]'} font-semibold tracking-[-0.01em]`}
      >
        {brand.suffix}
      </span>
    </a>
  )
}
