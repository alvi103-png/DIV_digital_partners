import { AudienceRow } from './components/AudienceRow'
import { ContactSection } from './components/ContactSection'
import { DiagnosticSection } from './components/diagnostic/DiagnosticSection'
import { FeatureSection } from './components/FeatureSection'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Highlight } from './components/Highlight'
import { LandingMotion } from './components/LandingMotion'
import { NavIntentProvider } from './components/NavIntentProvider'
import { Navbar } from './components/Navbar'
import { SmoothScroll } from './components/SmoothScroll'
import { buildFeatures } from './data/content'
import { I18nProvider } from './i18n/I18nProvider'
import { useI18n } from './i18n/useI18n'
import type { Locale } from './i18n/locales'

function Page() {
  const { m } = useI18n()
  return (
    <LandingMotion>
      <SmoothScroll />
      <NavIntentProvider>
        <a
          href="#contenido"
          className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-fg px-5 py-3 text-bg focus:translate-y-0"
        >
          {m.ui.skipLink}
        </a>
        <Navbar />
        <main id="contenido" tabIndex={-1} className="outline-none">
          <Hero />
          <AudienceRow />
          {buildFeatures(m).map((feature) => (
            <FeatureSection key={feature.id} {...feature} />
          ))}
          <Highlight />
          <DiagnosticSection />
          <ContactSection />
        </main>
        <Footer />
      </NavIntentProvider>
    </LandingMotion>
  )
}

export default function App({ locale }: { locale: Locale }) {
  return (
    <I18nProvider locale={locale}>
      <Page />
    </I18nProvider>
  )
}
