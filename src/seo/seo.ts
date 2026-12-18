/**
 * SEO técnico de la web: etiquetas de cada página, mapa del sitio, robots.txt y
 * página 404. Son funciones puras que usa scripts/prerender.js al construir.
 *
 * La dirección final de la web (`siteUrl`, p. ej. https://ejemplo.com) sale de la
 * variable SITE_URL. Sin ella no existen direcciones completas, así que no se
 * añaden canonical, hreflang, imagen para compartir ni mapa del sitio, y las
 * páginas salen con `noindex` para que ninguna dirección de pruebas se indexe.
 */

export interface SeoPage {
  locale: string
  /** Dirección dentro del sitio: `/`, `/en/`, `/ca/`. */
  path: string
  title: string
  description: string
  /** Idioma y región para Open Graph: es_ES, en_GB, ca_ES. */
  ogLocale: string
  /** Nombres de los servicios del catálogo, en el idioma de la página. */
  services: string[]
}

export const SITE_NAME = 'DIV · Digital Partners'
export const OG_IMAGE_PATH = '/og-image.png'
export const OG_IMAGE_SIZE = { width: 1200, height: 630 }

/** Escapa un texto para usarlo dentro de un atributo HTML. */
export function escapeAttr(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

/** Valida SITE_URL: debe ser http(s) y se devuelve sin barra final. Vacío si no se definió. */
export function normalizeSiteUrl(value: string | undefined): string {
  const raw = (value ?? '').trim()
  if (!raw) return ''
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    throw new Error(`SITE_URL no es una dirección válida: ${raw}`)
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:')
    throw new Error(`SITE_URL debe empezar por https:// (o http://): ${raw}`)
  if (url.pathname !== '/' || url.search || url.hash)
    throw new Error(`SITE_URL debe ser solo el dominio, sin ruta: ${raw}`)
  return url.origin
}

const abs = (siteUrl: string, path: string) => `${siteUrl}${path}`

/** Datos estructurados (schema.org) con solo lo que la web ya muestra. */
export function structuredData(page: SeoPage, siteUrl: string): string {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_NAME,
    description: page.description,
    inLanguage: page.locale,
    knowsLanguage: ['es', 'en', 'ca'],
    areaServed: [
      { '@type': 'Country', name: 'España' },
      { '@type': 'Place', name: 'Latinoamérica' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      itemListElement: page.services.map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  }
  if (siteUrl) {
    data.url = abs(siteUrl, page.path)
    data.image = abs(siteUrl, OG_IMAGE_PATH)
  }
  // `<` escapado para que ningún texto pueda cerrar la etiqueta <script>.
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/** Etiquetas que se añaden al final del `<head>` de una página. */
export function headTags(page: SeoPage, pages: SeoPage[], siteUrl: string): string {
  const meta = (attr: 'name' | 'property', key: string, content: string) =>
    `<meta ${attr}="${key}" content="${escapeAttr(content)}" />`
  const tags: string[] = []

  if (!siteUrl) tags.push(meta('name', 'robots', 'noindex, nofollow'))

  tags.push(
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', SITE_NAME),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:locale', page.ogLocale),
    ...pages
      .filter((p) => p.locale !== page.locale)
      .map((p) => meta('property', 'og:locale:alternate', p.ogLocale)),
    meta('name', 'twitter:card', siteUrl ? 'summary_large_image' : 'summary'),
    meta('name', 'twitter:title', page.title),
    meta('name', 'twitter:description', page.description),
  )

  if (siteUrl) {
    const image = abs(siteUrl, OG_IMAGE_PATH)
    tags.push(
      `<link rel="canonical" href="${abs(siteUrl, page.path)}" />`,
      ...pages.map(
        (p) =>
          `<link rel="alternate" hreflang="${p.locale}" href="${abs(siteUrl, p.path)}" />`,
      ),
      `<link rel="alternate" hreflang="x-default" href="${abs(siteUrl, pages[0].path)}" />`,
      meta('property', 'og:url', abs(siteUrl, page.path)),
      meta('property', 'og:image', image),
      meta('property', 'og:image:width', String(OG_IMAGE_SIZE.width)),
      meta('property', 'og:image:height', String(OG_IMAGE_SIZE.height)),
      meta('property', 'og:image:alt', page.title),
      meta('name', 'twitter:image', image),
    )
  }

  tags.push(
    `<script type="application/ld+json">${structuredData(page, siteUrl)}</script>`,
  )
  return tags.join('\n    ')
}

/** Mapa del sitio con las tres versiones y sus alternativas de idioma. Vacío sin siteUrl. */
export function sitemapXml(pages: SeoPage[], siteUrl: string): string {
  if (!siteUrl) return ''
  const urls = pages.map((page) => {
    const alternates = [
      ...pages.map(
        (p) =>
          `    <xhtml:link rel="alternate" hreflang="${p.locale}" href="${abs(siteUrl, p.path)}" />`,
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(siteUrl, pages[0].path)}" />`,
    ].join('\n')
    return `  <url>\n    <loc>${abs(siteUrl, page.path)}</loc>\n${alternates}\n  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
}

/** robots.txt: deja pasar a todos y, si hay dirección final, indica dónde está el mapa. */
export function robotsTxt(siteUrl: string): string {
  const lines = ['User-agent: *', 'Allow: /']
  if (siteUrl) lines.push('', `Sitemap: ${abs(siteUrl, '/sitemap.xml')}`)
  return `${lines.join('\n')}\n`
}

export interface NotFoundText {
  locale: string
  title: string
  text: string
  link: string
  path: string
}

/** Página 404 sencilla, sin JavaScript, con un enlace al inicio en cada idioma. */
export function notFoundHtml(texts: NotFoundText[]): string {
  const blocks = texts
    .map(
      (t) =>
        `    <section lang="${t.locale}">\n      <h1>${escapeAttr(t.title)}</h1>\n      <p>${escapeAttr(t.text)} <a href="${t.path}" hreflang="${t.locale}">${escapeAttr(t.link)}</a></p>\n    </section>`,
    )
    .join('\n')
  return `<!doctype html>
<html lang="${texts[0].locale}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <meta name="color-scheme" content="dark" />
    <title>404 · ${SITE_NAME}</title>
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-content: center; gap: 2rem; padding: 2rem; background: #1a0a15; color: #fbf3f8; font-family: system-ui, sans-serif; line-height: 1.6; }
      h1 { margin: 0 0 .25rem; font-size: 1.5rem; font-weight: 500; }
      p { margin: 0; color: #d3bfcc; }
      a { color: #ffb000; }
      a:focus-visible { outline: 3px solid #ffb000; outline-offset: 3px; }
    </style>
  </head>
  <body>
${blocks}
  </body>
</html>
`
}
