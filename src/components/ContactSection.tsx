import { sectionIds } from '../data/content'
import { useI18n } from '../i18n/useI18n'
import { ContactForm } from './ContactForm'
import { Reveal } from './Reveal'

export function ContactSection() {
  const { contact } = useI18n().m
  return (
    <section id={sectionIds.contact} className="scroll-mt-28 px-4 py-16 md:py-24">
      <div className="page-width grid gap-6 md:grid-cols-2">
        <Reveal className="glass flex flex-col justify-center gap-4 rounded-card p-8 md:p-12">
          <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] tracking-[-0.035em]">
            {contact.intro.title}
          </h2>
          <p className="text-lg text-fg-2">{contact.intro.text}</p>
          {/* Espacio reservado para correo y teléfono cuando existan */}
        </Reveal>
        <Reveal delay={0.1} className="glass rounded-card p-8 md:p-12">
          <h3 className="mb-6 text-2xl tracking-[-0.02em]">{contact.form.title}</h3>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
