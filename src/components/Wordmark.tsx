import logo from '../assets/logos/div-horizontal-negativo.svg'
import { useI18n } from '../i18n/useI18n'

/** Logo horizontal de DIV con el nombre (versión para fondo oscuro). */
export function Wordmark({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const { m } = useI18n()
  return (
    <a
      href="#inicio"
      aria-label={m.ui.home}
      className="inline-flex min-h-touch w-fit items-center self-center"
    >
      <img
        src={logo}
        alt=""
        width={size === 'lg' ? 243 : 210}
        height={size === 'lg' ? 44 : 38}
        className={size === 'lg' ? 'h-11 w-auto' : 'h-[38px] w-auto'}
        draggable={false}
      />
    </a>
  )
}
