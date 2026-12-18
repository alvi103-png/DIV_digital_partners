// Genera el HTML de cada idioma a partir de dist/index.html:
//   español → dist/index.html, inglés → dist/en/index.html, catalán → dist/ca/index.html
// Cada página lleva su idioma (`lang`), su título y su descripción.
// Si se define SITE_URL (la dirección final, p. ej. https://ejemplo.com), también
// añade las etiquetas hreflang y canonical, que exigen direcciones completas.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const marker = '<!--app-html-->'
const siteUrl = (process.env.SITE_URL ?? '').replace(/\/+$/, '')

const { render, pages } = await import(new URL('dist-ssr/entry-server.js', root).href)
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

function alternates(current) {
  if (!siteUrl) return ''
  const link = (rel, hreflang, path) =>
    `<link rel="${rel}"${hreflang ? ` hreflang="${hreflang}"` : ''} href="${siteUrl}${path}" />`
  return [
    link('canonical', '', current.path),
    ...pages.map((p) => link('alternate', p.locale, p.path)),
    link('alternate', 'x-default', pages[0].path),
  ].join('\n    ')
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
  const extra = alternates(page)
  if (extra) html = replaceOnce(html, /<\/head>/, () => `  ${extra}\n  </head>`)
  html = html.replace(marker, () => render(page.locale))

  const folder = page.path === '/' ? '' : page.path.replace(/^\/|\/$/g, '') + '/'
  if (folder) await mkdir(new URL(`dist/${folder}`, root), { recursive: true })
  await writeFile(new URL(`dist/${folder}index.html`, root), html)
  console.log(`HTML generado en dist/${folder}index.html (${page.locale})`)
}
await rm(new URL('dist-ssr', root), { recursive: true, force: true })
