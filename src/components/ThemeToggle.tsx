import { useEffect } from 'react'
import { Icon } from './Icon'

const KEY = 'div-theme'

/** Botón de tema. El tema inicial lo fija el script del <head> (ver index.html). */
export function ThemeToggle() {
  useEffect(() => {
    // Sin preferencia guardada, sigue los cambios del sistema.
    const query = matchMedia('(prefers-color-scheme: light)')
    const onChange = () => {
      if (!localStorage.getItem(KEY))
        document.documentElement.dataset.theme = query.matches ? 'light' : 'dark'
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  function toggle() {
    const root = document.documentElement
    const next = root.dataset.theme === 'light' ? 'dark' : 'light'
    root.dataset.theme = next
    try {
      localStorage.setItem(KEY, next)
    } catch {
      /* sin almacenamiento: el cambio dura hasta recargar */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Cambiar entre tema claro y oscuro"
      className="grid size-touch shrink-0 cursor-pointer place-items-center rounded-full transition hover:bg-on-brand/15 active:scale-[0.97]"
    >
      <Icon name="moon" className="theme-icon-moon size-5" />
      <Icon name="sun" className="theme-icon-sun size-5" />
    </button>
  )
}
