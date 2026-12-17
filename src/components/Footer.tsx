import { footer } from '../data/content'
import { Wordmark } from './Wordmark'

export function Footer() {
  return (
    <footer className="mt-10 border-t border-line px-[clamp(16px,4vw,48px)] py-12 text-[15px]">
      <div className="grid justify-items-center gap-10 text-center md:grid-cols-[1.5fr_1fr_1fr] md:justify-items-start md:text-left">
        <div className="grid content-start justify-items-center md:justify-items-start">
          <Wordmark size="lg" />
        </div>
        {footer.columns.map((column) => (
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
                      className="inline-flex min-h-touch items-center text-fg hover:underline md:min-h-8"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <span className="text-fg-2">{link.label}</span>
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
    </footer>
  )
}
