import type { Step } from '../data/diagnostic'

/** Textos de una tarjeta del mazo. */
export interface CardText {
  /** Una o dos líneas. */
  title: string[]
  text: string
}

/** Textos de una sección con título (la estructura está en data/content.tsx). */
export interface FeatureText {
  title: [string, string]
  text?: string
  deckLabel?: string
  cards?: Record<string, CardText>
}

export interface FieldErrors {
  nombre: string
  email: string
  emailFormat: string
  privacidad: string
}

/**
 * Todos los textos de la web en un idioma. Los tres idiomas cumplen este mismo
 * tipo: si falta una clave en uno, TypeScript lo avisa al compilar.
 */
export interface Messages {
  /** Título (hasta 60 caracteres) y descripción (70 a 160) que ven los buscadores y quien comparte el enlace. */
  meta: { title: string; description: string }
  /** Página que se muestra si la dirección no existe (404). */
  notFound: { title: string; text: string; link: string }
  ui: {
    skipLink: string
    mainNav: string
    /** Nombre accesible del logo, que enlaza al inicio. */
    home: string
    backToTop: string
    pauseMotion: string
    resumeMotion: string
    photosOf: (title: string) => string
    carouselRole: string
    cardRole: string
    deckHint: string
    deckLive: (n: number, total: number, title: string) => string
    cardLabel: (n: number, total: number, title: string) => string
    dotLabel: (n: number, total: number) => string
    contactCta: string
    optional: string
    stepOf: (n: number, total: number) => string
    language: string
  }
  nav: { servicios: string; proceso: string; nosotras: string; contacto: string }
  hero: { title: [string, string]; text: string; cta: string; note: string }
  audience: { title: string; items: string[] }
  teamPhotoAlts: string[]
  features: { servicios: FeatureText; proceso: FeatureText; nosotras: FeatureText }
  highlight: { plain: string; accent: string }
  illustrations: {
    web: string
    automatizaciones: string
    diaADia: string
    asistente: string
    escuchamos: string
    proponemos: string
    construimos: string
    crecemos: string
  }
  diagnostic: {
    title: string
    text: string
    cta: string
    back: string
    next: string
    finish: string
    restart: string
    requiredNote: string
    steps: Step[]
    contactFields: {
      nombre: string
      email: string
      negocio: string
      telefono: string
      notas: string
    }
    result: {
      title: (name: string) => string
      recommendations: string
      summary: string
      closing: string
      notConnected: string
      sendError: string
    }
    errors: FieldErrors & {
      pickOne: (legend: string) => string
      pickAtLeastOne: string
    }
    summaryLabels: {
      tipo: string
      sector: string
      situacion: string
      objetivos: string
      tareas: string
      horas: string
      plazo: string
      presupuesto: string
      nombre: string
      email: string
      negocio: string
      telefono: string
      notas: string
    }
    /** Palabra que une el último elemento de una lista ("a, b y c"). */
    listAnd: string
    reasons: {
      webSinWeb: string
      webMejorable: string
      webCrecer: string
      webGoogleClientes: string
      webGoogle: string
      webClientes: string
      autoTareas: (list: string, hours: string) => string
      /** Frase que se añade a `autoTareas` si la persona indicó las horas. */
      autoHoras: (hours: string) => string
      autoTiempo: string
      autoReservas: string
      autoHerramientas: string
      diaDatos: string
      diaApp: string
      diaFacturas: (list: string) => string
      iaQuiere: string
      iaMensajes: string
      fallback: string
    }
  }
  contact: {
    intro: { title: string; text: string }
    form: {
      title: string
      submit: string
      privacy: string
      notConnected: string
      nombre: string
      email: string
      mensaje: string
      errors: FieldErrors & { mensaje: string }
    }
  }
  footer: {
    copyright: string
    sections: string
    legal: string
    privacy: string
    language: string
  }
}
