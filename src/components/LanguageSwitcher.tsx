import { useEffect, useRef } from 'react'
import { useI18n } from '../i18n/useI18n'
import { localeInfo, locales } from '../i18n/locales'
import { Icon } from './Icon'

/**
 * Selector de idioma de la barra. Es un desplegable nativo (`details`): funciona
 * con teclado y sin JavaScript. Cada opción es un enlace normal a la versión de
 * la web en ese idioma, marcado con su propio `lang`.
 */
export function LanguageSwitcher() {
  const { locale, m } = useI18n()
  const ref = useRef<HTMLDetailsElement>(null)

  // Escape cierra el menú y devuelve el foco al botón; pulsar fuera también lo cierra.
  useEffect(() => {
    const details = ref.current
    if (!details) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !details.open) return
      details.open = false
      details.querySelector('summary')?.focus()
    }
    const onPointer = (e: PointerEvent) => {
      if (details.open && !details.contains(e.target as Node)) details.open = false
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [])

  const current = localeInfo[locale]

  return (
    <details ref={ref} className="relative">
      <summary className="flex min-h-touch cursor-pointer list-none items-center gap-1.5 px-2 select-none hover:underline sm:px-3 [&::-webkit-details-marker]:hidden">
        <Icon name="globe" className="size-4" />
        <span aria-hidden="true">{current.code}</span>
        <span className="sr-only">
          {current.code}, {m.ui.language}: {current.name}
        </span>
      </summary>
      <ul className="absolute top-full right-0 mt-1 grid min-w-44 list-none gap-0.5 rounded-control border border-on-brand/30 bg-brand-to p-1.5 shadow-lg">
        {locales.map((l) => {
          const info = localeInfo[l]
          const active = l === locale
          return (
            <li key={l}>
              <a
                href={info.path}
                lang={l}
                hrefLang={l}
                aria-current={active ? 'true' : undefined}
                className={`flex min-h-touch items-center justify-between gap-3 rounded-control px-3 hover:bg-on-brand/10 ${active ? 'font-semibold' : ''}`}
              >
                {info.name}
                {active && <Icon name="check" className="size-4" />}
              </a>
            </li>
          )
        })}
      </ul>
    </details>
  )
}
