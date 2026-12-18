import { describe, expect, it } from 'vitest'
import { catalog } from '../i18n/catalog'
import { localeInfo, locales } from '../i18n/locales'
import {
  headTags,
  normalizeSiteUrl,
  notFoundHtml,
  robotsTxt,
  sitemapXml,
  structuredData,
} from './seo'
import type { SeoPage } from './seo'

const pages: SeoPage[] = locales.map((locale) => ({
  locale,
  path: localeInfo[locale].path,
  title: catalog[locale].meta.title,
  description: catalog[locale].meta.description,
  ogLocale: localeInfo[locale].ogLocale,
  services: Object.values(catalog[locale].features.servicios.cards ?? {}).map((c) =>
    c.title.join(' '),
  ),
}))
const [es, en] = pages
const site = 'https://ejemplo.test'

describe('textos para buscadores', () => {
  it.each(pages)(
    '$locale: título de hasta 60 caracteres y descripción de 70 a 160',
    (p) => {
      expect(p.title.length).toBeLessThanOrEqual(60)
      expect(p.description.length).toBeGreaterThanOrEqual(70)
      expect(p.description.length).toBeLessThanOrEqual(160)
    },
  )
  it('cada idioma tiene un título y una descripción distintos', () => {
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length)
    expect(new Set(pages.map((p) => p.description)).size).toBe(pages.length)
  })
})

describe('normalizeSiteUrl', () => {
  it('quita la barra final y acepta solo dominios', () => {
    expect(normalizeSiteUrl('https://ejemplo.com/')).toBe('https://ejemplo.com')
    expect(normalizeSiteUrl(' https://www.ejemplo.com ')).toBe('https://www.ejemplo.com')
    expect(normalizeSiteUrl(undefined)).toBe('')
    expect(normalizeSiteUrl('')).toBe('')
  })
  it('rechaza lo que no sea una dirección completa y sin ruta', () => {
    expect(() => normalizeSiteUrl('ejemplo.com')).toThrow()
    expect(() => normalizeSiteUrl('ftp://ejemplo.com')).toThrow()
    expect(() => normalizeSiteUrl('https://ejemplo.com/es/')).toThrow()
  })
})

describe('headTags', () => {
  it('sin dirección final: noindex, sin canonical, hreflang ni imagen', () => {
    const html = headTags(es, pages, '')
    expect(html).toContain('noindex')
    expect(html).not.toMatch(/canonical|hreflang|og:image|og:url/)
    expect(html).toContain('og:title')
  })
  it('con dirección final: indexable, con canonical, hreflang e imagen', () => {
    const html = headTags(en, pages, site)
    expect(html).not.toContain('noindex')
    expect(html).toContain(`<link rel="canonical" href="${site}/en/" />`)
    expect(html).toContain(`hreflang="ca" href="${site}/ca/"`)
    expect(html).toContain(`hreflang="x-default" href="${site}/"`)
    expect(html).toContain(`content="${site}/og-image.png"`)
    expect(html).toContain('og:locale" content="en_GB"')
    expect(html).toContain('og:locale:alternate" content="es_ES"')
    expect(html).not.toContain('og:locale:alternate" content="en_GB"')
  })
  it('escapa los textos de los atributos', () => {
    const html = headTags({ ...es, title: 'A "b" <c> & d' }, pages, site)
    expect(html).toContain('A &quot;b&quot; &lt;c> &amp; d')
  })
})

describe('structuredData', () => {
  it('es JSON válido con los cuatro servicios y sin datos inventados', () => {
    const data = JSON.parse(structuredData(es, site))
    expect(data['@type']).toBe('ProfessionalService')
    expect(data.hasOfferCatalog.itemListElement).toHaveLength(4)
    expect(data.url).toBe(`${site}/`)
    expect(data).not.toHaveProperty('telephone')
    expect(data).not.toHaveProperty('email')
    expect(data).not.toHaveProperty('address')
  })
  it('sin dirección final no lleva url ni imagen', () => {
    const data = JSON.parse(structuredData(es, ''))
    expect(data).not.toHaveProperty('url')
    expect(data).not.toHaveProperty('image')
  })
  it('no deja que un texto cierre la etiqueta script', () => {
    expect(structuredData({ ...es, description: '</script><b>' }, '')).not.toContain(
      '</script>',
    )
  })
})

describe('sitemapXml, robotsTxt y notFoundHtml', () => {
  it('el mapa lista las tres páginas con sus alternativas', () => {
    const xml = sitemapXml(pages, site)
    expect(xml.match(/<loc>/g)).toHaveLength(3)
    expect(xml).toContain(`<loc>${site}/ca/</loc>`)
    expect(xml.match(/hreflang="/g)).toHaveLength(12)
    expect(sitemapXml(pages, '')).toBe('')
  })
  it('robots.txt deja pasar y enlaza el mapa solo con dirección final', () => {
    expect(robotsTxt('')).toBe('User-agent: *\nAllow: /\n')
    expect(robotsTxt(site)).toContain(`Sitemap: ${site}/sitemap.xml`)
  })
  it('la página 404 enlaza al inicio de cada idioma y no se indexa', () => {
    const html = notFoundHtml(
      locales.map((l) => ({
        locale: l,
        path: localeInfo[l].path,
        ...catalog[l].notFound,
      })),
    )
    expect(html).toContain('noindex')
    for (const l of locales) expect(html).toContain(`href="${localeInfo[l].path}"`)
  })
})
