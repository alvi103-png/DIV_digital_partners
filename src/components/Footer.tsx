import { navLinks } from '../data/content'
import { useI18n } from '../i18n/useI18n'
import { localeInfo, locales } from '../i18n/locales'
import { BackToTop } from './BackToTop'
import { Wordmark } from './Wordmark'

interface Column {
  title: string
  links: { label: string; href?: string; lang?: string }[]
}

export function Footer() {
  const { locale, m } = useI18n()
  const footer = m.footer
  const columns: Column[] = [
    {
      title: footer.sections,
      links: navLinks.map((link) => ({ label: m.nav[link.id], href: link.href })),
    },
    { title: footer.legal, links: [{ label: footer.privacy }] },
    {
      title: footer.language,
      links: locales.map((l) => ({
        label: localeInfo[l].name,
        // El idioma en el que se está no es un enlace: ya estás ahí.
        href: l === locale ? undefined : localeInfo[l].path,
        lang: l,
      })),
    },
  ]
  return (
    <footer className="mt-10 border-t border-line px-[clamp(16px,4vw,48px)] py-12 text-[15px]">
      <div className="grid justify-items-center gap-10 text-center md:grid-cols-[1.5fr_1fr_1fr_1fr] md:justify-items-start md:text-left">
        <div className="grid content-start justify-items-center md:justify-items-start">
          <Wordmark size="lg" />
        </div>
        {columns.map((column) => (
          <div
            key={column.title}
            className="grid content-start justify-items-center gap-2 md:justify-items-start"
          >
            <h2 className="text-xs font-medium tracking-widest text-fg-2 uppercase">
              {column.title}
            </h2>
            <ul className="grid gap-1">
              {column.links.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <a
                      href={link.href}
                      lang={link.lang}
                      hrefLang={link.lang}
                      className="inline-flex min-h-touch items-center text-fg hover:underline md:min-h-8"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <span
                      lang={link.lang}
                      aria-current={link.lang ? 'true' : undefined}
                      className="text-fg-2"
                    >
                      {link.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-10 border-t border-line pt-6 text-center text-xs md:text-left text-fg-2">
        {footer.copyright}
      </p>
      {/* Dentro del pie para que quede dentro de un landmark; se posiciona fija. */}
      <BackToTop />
    </footer>
  )
}
