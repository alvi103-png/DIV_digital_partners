import { navLinks } from '../data/content'
import { useNavIntent } from '../hooks/useNavIntent'
import { useI18n } from '../i18n/useI18n'
import { directionForIndex } from '../lib/ui/navIntent'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Wordmark } from './Wordmark'

/** En móvil solo se ven Servicios y Contacto. */
const hiddenOnMobile = new Set(['#proceso', '#nosotras'])

/** Barra fija a todo el ancho, de color sólido (como la maqueta 4). */
export function Navbar() {
  const intent = useNavIntent()
  const { m } = useI18n()

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-brand-to px-[clamp(16px,4vw,48px)] text-on-brand">
      <div className="flex h-[72px] items-center justify-between gap-4">
        <Wordmark />
        <nav
          aria-label={m.ui.mainNav}
          className="flex items-center gap-1 text-[15px] sm:gap-4"
        >
          {navLinks.map((link, i) => {
            const direction = directionForIndex(i)
            return (
              <a
                key={link.href}
                href={link.href}
                onPointerEnter={() => intent.point(direction)}
                onPointerLeave={() => intent.point(null)}
                onFocus={() => intent.point(direction)}
                onBlur={() => intent.point(null)}
                onClick={() => intent.pulse(direction)}
                className={`${hiddenOnMobile.has(link.href) ? 'hidden md:flex' : 'flex'} min-h-touch items-center px-2 underline-offset-8 hover:underline sm:px-3`}
              >
                {m.nav[link.id]}
              </a>
            )
          })}
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  )
}
