// Genera el HTML de cada idioma a partir de dist/index.html:
//   español → dist/index.html, inglés → dist/en/index.html, catalán → dist/ca/index.html
// Cada página lleva su idioma (`lang`), título, descripción y etiquetas de SEO.
// También escribe dist/robots.txt, dist/sitemap.xml y dist/404.html.
//
// SITE_URL es la dirección final de la web (p. ej. https://ejemplo.com). Sin ella
// las páginas salen con `noindex` y sin canonical, hreflang, imagen para compartir
// ni mapa del sitio (todo eso exige direcciones completas): así una dirección de
// pruebas no se indexa. Para publicar: SITE_URL=https://ejemplo.com npm run build
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const marker = '<!--app-html-->'

const ssr = await import(new URL('dist-ssr/entry-server.js', root).href)
const { render, pages, notFoundTexts, headTags, notFoundHtml, robotsTxt, sitemapXml } =
  ssr
const siteUrl = ssr.normalizeSiteUrl(process.env.SITE_URL)
const template = await readFile(new URL('dist/index.html', root), 'utf8')

if (!template.includes(marker)) {
  throw new Error(`No se encontró ${marker} en dist/index.html`)
}

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Cambia una etiqueta y falla si no la encuentra (mejor que publicar sin traducir). */
function replaceOnce(html, pattern, replacer) {
  if (!pattern.test(html)) throw new Error(`No se encontró ${pattern} en dist/index.html`)
  return html.replace(pattern, replacer)
}

for (const page of pages) {
  let html = template
  html = replaceOnce(html, /<html lang="[^"]*"/, () => `<html lang="${page.locale}"`)
  html = replaceOnce(
    html,
    /<title>[^<]*<\/title>/,
    () => `<title>${escape(page.title)}</title>`,
  )
  html = replaceOnce(
    html,
    /(<meta\s+name="description"\s+content=")[^"]*(")/,
    (_, open, close) => `${open}${escape(page.description)}${close}`,
  )
  html = replaceOnce(
    html,
    /<\/head>/,
    () => `  ${headTags(page, pages, siteUrl)}\n  </head>`,
  )
  html = html.replace(marker, () => render(page.locale))

  const folder = page.path === '/' ? '' : page.path.replace(/^\/|\/$/g, '') + '/'
  if (folder) await mkdir(new URL(`dist/${folder}`, root), { recursive: true })
  await writeFile(new URL(`dist/${folder}index.html`, root), html)
  console.log(`HTML generado en dist/${folder}index.html (${page.locale})`)
}

await writeFile(new URL('dist/404.html', root), notFoundHtml(notFoundTexts))
await writeFile(new URL('dist/robots.txt', root), robotsTxt(siteUrl))
if (siteUrl)
  await writeFile(new URL('dist/sitemap.xml', root), sitemapXml(pages, siteUrl))
console.log(
  'Generados dist/404.html, dist/robots.txt' + (siteUrl ? ' y dist/sitemap.xml' : ''),
)
console.log(
  siteUrl
    ? `SEO listo para ${siteUrl}: indexable, con canonical, hreflang y mapa del sitio.`
    : 'AVISO: SITE_URL no está definido. Las páginas salen con noindex (solo para pruebas). Para publicar: SITE_URL=https://tu-dominio.com npm run build',
)
await rm(new URL('dist-ssr', root), { recursive: true, force: true })
