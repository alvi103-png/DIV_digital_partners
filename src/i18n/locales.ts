/** Idiomas de la web. El español es el principal y vive en la raíz; los demás, en su carpeta. */
export const locales = ['es', 'en', 'ca'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'es'

export interface LocaleInfo {
  /** Nombre del idioma en su propio idioma (así lo reconoce quien lo habla). */
  name: string
  /** Código corto que se ve en la barra. */
  code: string
  /** Dirección de la versión de la web en ese idioma. */
  path: string
  /** Código de idioma y región para Open Graph (al compartir el enlace). */
  ogLocale: string
}

export const localeInfo: Record<Locale, LocaleInfo> = {
  es: { name: 'Español', code: 'ES', path: '/', ogLocale: 'es_ES' },
  en: { name: 'English', code: 'EN', path: '/en/', ogLocale: 'en_GB' },
  ca: { name: 'Català', code: 'CA', path: '/ca/', ogLocale: 'ca_ES' },
}

/** Idioma que corresponde a una dirección (`/en/`, `/ca/…`); el resto es español. */
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split('/').filter(Boolean)[0]
  return locales.find((l) => l !== defaultLocale && l === first) ?? defaultLocale
}
