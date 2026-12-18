import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { catalog } from './i18n/catalog'
import { localeInfo, locales } from './i18n/locales'
import type { Locale } from './i18n/locales'
import {
  headTags,
  normalizeSiteUrl,
  notFoundHtml,
  robotsTxt,
  sitemapXml,
} from './seo/seo'
import type { SeoPage } from './seo/seo'

export function render(locale: Locale): string {
  return renderToString(
    <StrictMode>
      <App locale={locale} />
    </StrictMode>,
  )
}

/** Datos de cada versión de la web que necesita el generador de HTML (scripts/prerender.js). */
export const pages: SeoPage[] = locales.map((locale) => ({
  locale,
  path: localeInfo[locale].path,
  title: catalog[locale].meta.title,
  description: catalog[locale].meta.description,
  ogLocale: localeInfo[locale].ogLocale,
  services: Object.values(catalog[locale].features.servicios.cards ?? {}).map((card) =>
    card.title.join(' '),
  ),
}))

export const notFoundTexts = locales.map((locale) => ({
  locale,
  path: localeInfo[locale].path,
  ...catalog[locale].notFound,
}))

export { headTags, normalizeSiteUrl, notFoundHtml, robotsTxt, sitemapXml }
