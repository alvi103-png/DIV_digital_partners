/*
 * Todo el contenido de la web sale de este archivo. Los textos son los
 * aprobados en specs/spec.md: para cambiar un texto, un servicio o un paso,
 * edita aquí (y su ilustración en components/illustrations.tsx).
 */
import type { ComponentType } from 'react'
import vivianaImg from '../assets/fotos/web/viviana_linkedin.jpg'
import damarisImg from '../assets/fotos/web/damaris_linkedin.jpg'
import juntasImg from '../assets/fotos/web/juntas_hackbarna.jpg'
import buildingImg from '../assets/fotos/web/building_together.jpg'
import hackmeridianImg from '../assets/fotos/web/hackmeridian.jpg'
import type { CarouselPhoto } from '../components/PhotoCarousel'
import {
  AssistantIllustration,
  AutomationIllustration,
  BuildIllustration,
  EverydayIllustration,
  GrowIllustration,
  ListenIllustration,
  ProposeIllustration,
  WebIllustration,
} from '../components/illustrations'

export type Tone = 'plum' | 'sun' | 'coral' | 'lilac'

export interface DeckCard {
  id: string
  /** Una o dos líneas. */
  title: string[]
  text?: string
  tone: Tone
  /** Ilustración. Si falta, se muestra un hueco con el logo. */
  media?: ComponentType
}

export interface FeatureData {
  id: string
  title: [string, string]
  /** Una frase por línea y el símbolo de marca debajo, centrado. */
  stacked?: boolean
  /** Los dos nombres del título intercambian su lugar cada pocos segundos. */
  swapNames?: boolean
  text?: string
  cta: string
  /** Franja de color de fondo de la sección. */
  band?: 'a' | 'b'
  /** Sin tarjetas, la sección no muestra el mazo. */
  deckLabel?: string
  cards?: DeckCard[]
  /** Carrusel de fotos que se muestra bajo el título. */
  photos?: CarouselPhoto[]
}

export const brand = { name: 'DIV', suffix: 'Digital Partners' }

export interface NavLink {
  label: string
  /** Sin enlace, se muestra como texto. */
  href?: string
}

export const navLinks: NavLink[] = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Nosotras', href: '#nosotras' },
  { label: 'Contacto', href: '#contacto' },
]

export const hero = {
  /** Cada frase va en su línea; la segunda lleva el color de acento. */
  title: ['Ideas diferentes.', 'Soluciones reales.'],
  text: 'Páginas web, automatizaciones e inteligencia artificial para negocios que quieren crecer sin complicarse.',
  cta: { label: 'Cuéntanos tu proyecto', href: '#contacto' },
  note: 'Te escribimos en menos de 24 horas hábiles.',
} as const

export const audience = {
  title: 'Para quién trabajamos',
  items: ['Pymes', 'Autónomos', 'España', 'Latinoamérica', 'Trabajo en remoto'],
}

const teamPhotos: CarouselPhoto[] = [
  {
    src: vivianaImg,
    alt: 'Viviana sonriendo frente a un muro de plantas',
    focus: '50% 30%',
  },
  { src: juntasImg, alt: 'Viviana y Damaris en el Hackbarna', focus: '50% 30%' },
  {
    src: damarisImg,
    alt: 'Damaris sonriendo con la playa de Barcelona de fondo',
    focus: '47% 30%',
  },
  {
    src: buildingImg,
    alt: 'Viviana y Damaris trabajando con sus portátiles en un hackathon',
    focus: '50% 30%',
  },
  {
    src: hackmeridianImg,
    alt: 'Damaris y Viviana en el Meridian 2026 de Lisboa',
    focus: '50% 55%',
  },
]

const contactCta = 'Cuéntanos tu proyecto'

export const features: FeatureData[] = [
  {
    id: 'servicios',
    title: ['Todo lo digital de tu negocio', 'en un solo lugar'],
    stacked: true,
    text: 'Elige un servicio o combínalos. Todos están pensados para funcionar juntos.',
    cta: contactCta,
    deckLabel: 'Servicios de DIV',
    cards: [
      {
        id: 'web',
        title: ['Páginas web'],
        text: 'Creamos tu web o mejoramos la que ya tienes, para que sea rápida y fácil de actualizar.',
        tone: 'plum',
        media: WebIllustration,
      },
      {
        id: 'automatizaciones',
        title: ['Automatizaciones'],
        text: 'Menos tareas repetidas: llega un formulario, se guarda en tu lista de clientes y sale la respuesta por WhatsApp.',
        tone: 'sun',
        media: AutomationIllustration,
      },
      {
        id: 'dia-a-dia',
        title: ['Soluciones para', 'el día a día'],
        text: 'Soluciones digitales a medida para simplificar la gestión de tu negocio.',
        tone: 'coral',
        media: EverydayIllustration,
      },
      {
        id: 'ia',
        title: ['Inteligencia', 'artificial'],
        text: 'Un asistente que atiende por ti, responde dudas y propone horarios a tus clientes.',
        tone: 'lilac',
        media: AssistantIllustration,
      },
    ],
  },
  {
    id: 'proceso',
    title: ['Cuatro pasos', 'Sin sorpresas'],
    stacked: true,
    band: 'a',
    cta: contactCta,
    deckLabel: 'Proceso de trabajo',
    cards: [
      {
        id: 'escuchamos',
        title: ['1. Escuchamos'],
        text: 'Una llamada para entender tu negocio y tus metas.',
        tone: 'sun',
        media: ListenIllustration,
      },
      {
        id: 'proponemos',
        title: ['2. Proponemos'],
        text: 'Solución, tiempos y precio claros desde el inicio.',
        tone: 'plum',
        media: ProposeIllustration,
      },
      {
        id: 'construimos',
        title: ['3. Construimos'],
        text: 'Avances semanales que puedes ver y comentar.',
        tone: 'lilac',
        media: BuildIllustration,
      },
      {
        id: 'crecemos',
        title: ['4. Crecemos'],
        text: 'Medimos, ajustamos y seguimos a tu lado.',
        tone: 'coral',
        media: GrowIllustration,
      },
    ],
  },
  {
    id: 'nosotras',
    title: ['Viviana', 'Damaris'],
    swapNames: true,
    band: 'b',
    text: 'Dos socias que unen diseño, tecnología y estrategia.',
    cta: contactCta,
    photos: teamPhotos,
  },
]

export const highlight = {
  plain: 'Hablamos claro y construimos',
  accent: 'soluciones que de verdad usas.',
}

/** Diagnóstico digital. Las preguntas están en data/diagnostic.ts. */
export const diagnostic = {
  id: 'diagnostico',
  title: '¿No sabes por dónde empezar? Empecemos por escucharte.',
  text: 'Responde 6 preguntas sencillas sobre tu negocio y te diremos qué te conviene más. Sin tecnicismos y sin compromiso.',
  cta: 'Hacer el diagnóstico',
  back: 'Atrás',
  next: 'Siguiente',
  finish: 'Ver mi punto de partida',
  restart: 'Volver a empezar',
  requiredNote: 'Los campos con * son obligatorios.',
  result: {
    title: (name: string) => `Gracias, ${name}. Este es tu punto de partida.`,
    recommendations: 'Lo que te recomendamos',
    summary: 'Lo que nos has contado',
    closing: 'Te escribimos en menos de 24 horas hábiles.',
    // Hasta que se conecte el envío (T17), la pantalla final avisa de que no se envía nada.
    notConnected:
      'Esta versión todavía no envía tus respuestas: el envío se conectará cuando DIV tenga su correo propio.',
    sendError: 'No pudimos enviar tus respuestas. Inténtalo de nuevo en unos minutos.',
  },
}

export const contact = {
  id: 'contacto',
  intro: {
    title: 'Empieza por contarnos qué necesitas',
    text: 'Te escribimos en menos de 24 horas hábiles.',
  },
  form: {
    title: '¿Hablamos de tu proyecto?',
    submit: 'Quiero que me contacten',
    privacy: 'Acepto el aviso de privacidad (pendiente de redactar)',
    // Hasta que haya dominio y correo, el formulario no envía nada.
    notConnected:
      'Gracias. Esta versión todavía no envía mensajes: el envío se conectará cuando DIV tenga su correo propio.',
  },
}

export const footer: {
  copyright: string
  columns: { title: string; links: NavLink[] }[]
} = {
  copyright: '© 2026 DIV · Digital Partners',
  columns: [
    { title: 'Secciones', links: navLinks },
    { title: 'Legal', links: [{ label: 'Aviso de privacidad (pendiente)' }] },
  ],
}
