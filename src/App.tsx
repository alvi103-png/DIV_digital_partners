import { BackToTop } from './components/BackToTop'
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
import { features } from './data/content'

export default function App() {
  return (
    <LandingMotion>
      <SmoothScroll />
      <NavIntentProvider>
        <a
          href="#contenido"
          className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-fg px-5 py-3 text-bg focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <Navbar />
        <main id="contenido" tabIndex={-1} className="outline-none">
          <Hero />
          <AudienceRow />
          {features.map((feature) => (
            <FeatureSection key={feature.id} {...feature} />
          ))}
          <Highlight />
          <DiagnosticSection />
          <ContactSection />
        </main>
        <Footer />
        <BackToTop />
      </NavIntentProvider>
    </LandingMotion>
  )
}
