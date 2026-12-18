import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/useI18n'
import { Icon } from './Icon'

/** Margen, en píxeles, desde el fondo de la página a partir del cual aparece la flecha. */
const NEAR_BOTTOM = 160

/** Flecha para volver a la cabecera; solo aparece al llegar al final de la página. */
export function BackToTop() {
  const { m } = useI18n()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => {
      const bottom = window.scrollY + window.innerHeight
      setVisible(bottom >= document.documentElement.scrollHeight - NEAR_BOTTOM)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    // Oculta, no recibe foco ni la leen los lectores de pantalla (visibility: hidden).
    <a
      href="#inicio"
      aria-label={m.ui.backToTop}
      className={`fixed right-4 bottom-4 z-40 grid size-touch place-items-center rounded-full border border-on-brand/30 bg-brand-to text-on-brand shadow-lg transition active:scale-[0.97] ${
        visible ? 'opacity-100' : 'invisible translate-y-2 opacity-0'
      }`}
    >
      <Icon name="arrow-up" className="size-5" />
    </a>
  )
}
