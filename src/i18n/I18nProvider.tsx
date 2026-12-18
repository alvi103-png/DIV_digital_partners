import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { catalog } from './catalog'
import type { Locale } from './locales'
import { I18nContext } from './useI18n'

/** Da a toda la web el idioma y sus textos. */
export function I18nProvider({
  locale,
  children,
}: {
  locale: Locale
  children: ReactNode
}) {
  const m = catalog[locale]

  // En la web publicada el HTML ya sale con su `lang` y su título; esto cubre el servidor de desarrollo.
  useEffect(() => {
    document.documentElement.lang = locale
    document.title = m.meta.title
  }, [locale, m])

  return <I18nContext.Provider value={{ locale, m }}>{children}</I18nContext.Provider>
}
