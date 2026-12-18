/*
 * Textos en español: son los aprobados en specs/spec.md. Es el idioma de
 * referencia; el inglés (en.ts) y el catalán (ca.ts) siguen su misma forma.
 */
import type { Messages } from './types'

export const es: Messages = {
  meta: {
    title: 'DIV · Digital Partners | Webs, automatizaciones e IA',
    description:
      'Páginas web, automatizaciones e inteligencia artificial para negocios que quieren crecer sin complicarse.',
  },
  notFound: {
    title: 'No encontramos esta página',
    text: 'La dirección no existe o ha cambiado.',
    link: 'Ir al inicio',
  },
  ui: {
    skipLink: 'Saltar al contenido',
    mainNav: 'Principal',
    home: 'DIV Digital Partners, ir al inicio',
    backToTop: 'Volver al inicio de la página',
    pauseMotion: 'Pausar animaciones',
    resumeMotion: 'Reanudar animaciones',
    photosOf: (title) => `Fotos de ${title}`,
    carouselRole: 'carrusel',
    cardRole: 'tarjeta',
    deckHint: 'Usa las flechas izquierda y derecha para cambiar de tarjeta.',
    deckLive: (n, total, title) => `Tarjeta ${n} de ${total}: ${title}`,
    cardLabel: (n, total, title) => `${n} de ${total}: ${title}`,
    dotLabel: (n, total) => `Ir a la tarjeta ${n} de ${total}`,
    contactCta: 'Cuéntanos tu proyecto',
    optional: '(opcional)',
    stepOf: (n, total) => `Paso ${n} de ${total}`,
    language: 'Idioma',
  },
  nav: {
    servicios: 'Servicios',
    proceso: 'Proceso',
    nosotras: 'Nosotras',
    contacto: 'Contacto',
  },
  hero: {
    title: ['Ideas diferentes.', 'Soluciones reales.'],
    text: 'Páginas web, automatizaciones e inteligencia artificial para negocios que quieren crecer sin complicarse.',
    cta: 'Cuéntanos tu proyecto',
    note: 'Te escribimos en menos de 24 horas hábiles.',
  },
  audience: {
    title: 'Para quién trabajamos',
    items: ['Pymes', 'Autónomos', 'España', 'Latinoamérica', 'Trabajo en remoto'],
  },
  teamPhotoAlts: [
    'Viviana sonriendo frente a un muro de plantas',
    'Viviana y Damaris en el Hackbarna',
    'Damaris sonriendo con la playa de Barcelona de fondo',
    'Viviana y Damaris trabajando con sus portátiles en un hackathon',
    'Damaris y Viviana en el Meridian 2026 de Lisboa',
  ],
  features: {
    servicios: {
      title: ['Todo lo digital de tu negocio', 'en un solo lugar'],
      text: 'Elige un servicio o combínalos. Todos están pensados para funcionar juntos.',
      deckLabel: 'Servicios de DIV',
      cards: {
        web: {
          title: ['Páginas web'],
          text: 'Creamos tu web o mejoramos la que ya tienes, para que sea rápida y fácil de actualizar.',
        },
        automatizaciones: {
          title: ['Automatizaciones'],
          text: 'Menos tareas repetidas: llega un formulario, se guarda en tu lista de clientes y sale la respuesta por WhatsApp.',
        },
        'dia-a-dia': {
          title: ['Soluciones para', 'el día a día'],
          text: 'Soluciones digitales a medida para simplificar la gestión de tu negocio.',
        },
        ia: {
          title: ['Inteligencia', 'artificial'],
          text: 'Un asistente que atiende por ti, responde dudas y propone horarios a tus clientes.',
        },
      },
    },
    proceso: {
      title: ['Cuatro pasos', 'Sin sorpresas'],
      deckLabel: 'Proceso de trabajo',
      cards: {
        escuchamos: {
          title: ['1. Escuchamos'],
          text: 'Una llamada para entender tu negocio y tus metas.',
        },
        proponemos: {
          title: ['2. Proponemos'],
          text: 'Solución, tiempos y precio claros desde el inicio.',
        },
        construimos: {
          title: ['3. Construimos'],
          text: 'Avances semanales que puedes ver y comentar.',
        },
        crecemos: {
          title: ['4. Crecemos'],
          text: 'Medimos, ajustamos y seguimos a tu lado.',
        },
      },
    },
    nosotras: {
      title: ['Viviana', 'Damaris'],
      text: 'Dos socias que unen diseño, tecnología y estrategia.',
    },
  },
  highlight: {
    plain: 'Hablamos claro y construimos',
    accent: 'soluciones que de verdad usas.',
  },
  illustrations: {
    web: 'Tres ventanas de navegador apiladas, que representan páginas web',
    automatizaciones:
      'Un formulario que se guarda en una lista de clientes y genera un mensaje de respuesta',
    diaADia: 'Una lista de tareas del día, con algunas ya hechas',
    asistente:
      'Una conversación en la que un asistente responde a una pregunta de un cliente',
    escuchamos:
      'Dos globos de diálogo que se responden, como una llamada para escuchar al cliente',
    proponemos:
      'Un documento con la solución, los tiempos y el precio, marcado como aceptado',
    construimos: 'Cuatro bloques que suben como escalones, uno por cada avance semanal',
    crecemos: 'Un gráfico de línea que sube con el tiempo',
  },
  diagnostic: {
    title: '¿No sabes por dónde empezar? Empecemos por escucharte.',
    text: 'Responde 6 preguntas sencillas sobre tu negocio y te diremos qué te conviene más. Sin tecnicismos y sin compromiso.',
    cta: 'Hacer el diagnóstico',
    back: 'Atrás',
    next: 'Siguiente',
    finish: 'Ver mi punto de partida',
    restart: 'Volver a empezar',
    requiredNote: 'Los campos con * son obligatorios.',
    steps: [
      {
        id: 'negocio',
        title: 'Primero, cuéntanos sobre tu negocio',
        groups: [
          {
            key: 'tipo',
            legend: 'Tipo de negocio',
            multi: false,
            required: true,
            options: [
              { id: 'autonomo', label: 'Autónomo/a' },
              { id: 'pyme', label: 'Pyme' },
              { id: 'empieza', label: 'Proyecto que empieza' },
              { id: 'trayectoria', label: 'Empresa con años de trayectoria' },
            ],
          },
          {
            key: 'sector',
            legend: 'Sector',
            multi: false,
            required: true,
            options: [
              { id: 'restauracion', label: 'Restauración' },
              { id: 'salud', label: 'Salud y bienestar' },
              { id: 'comercio', label: 'Comercio' },
              { id: 'servicios', label: 'Servicios profesionales' },
              { id: 'educacion', label: 'Educación y formación' },
              { id: 'turismo', label: 'Turismo' },
              { id: 'otro', label: 'Otro' },
            ],
          },
        ],
      },
      {
        id: 'situacion',
        title: '¿Dónde estás hoy en lo digital?',
        groups: [
          {
            key: 'situacion',
            legend: 'Tu situación digital (puedes marcar varias)',
            multi: true,
            required: true,
            hideLegend: true,
            options: [
              { id: 'sin-web', label: 'Aún no tengo web' },
              { id: 'web-mejorable', label: 'Tengo web, pero no me convence' },
              { id: 'web-mas', label: 'Mi web funciona y quiero crecer' },
              { id: 'herramientas', label: 'Uso muchas herramientas sueltas' },
            ],
          },
        ],
      },
      {
        id: 'objetivos',
        title: '¿Qué te gustaría conseguir?',
        groups: [
          {
            key: 'objetivos',
            legend: 'Lo que te gustaría conseguir (puedes marcar varias)',
            multi: true,
            required: true,
            hideLegend: true,
            options: [
              { id: 'google', label: 'Que me encuentren en Google' },
              { id: 'clientes', label: 'Conseguir más clientes' },
              { id: 'tiempo', label: 'Ahorrar tiempo en tareas repetitivas' },
              { id: 'reservas', label: 'Gestionar reservas o citas' },
              { id: 'datos', label: 'Ordenar clientes y datos' },
              { id: 'ia', label: 'Usar IA en mi negocio' },
              { id: 'app', label: 'Una app para mis clientes' },
            ],
          },
        ],
      },
      {
        id: 'tareas',
        title: '¿Qué tareas te roban más tiempo?',
        groups: [
          {
            key: 'tareas',
            legend: 'Tareas que más tiempo te quitan (puedes marcar varias)',
            multi: true,
            required: false,
            options: [
              { id: 'mensajes', label: 'Responder emails y WhatsApp' },
              { id: 'citas', label: 'Agendar citas' },
              { id: 'facturas', label: 'Facturas y presupuestos' },
              { id: 'redes', label: 'Publicar en redes' },
              { id: 'copiar', label: 'Pasar datos de una herramienta a otra' },
              { id: 'seguimiento', label: 'Hacer seguimiento de clientes' },
            ],
          },
          {
            key: 'horas',
            legend: 'Horas a la semana',
            multi: false,
            required: false,
            options: [
              { id: 'menos-2', label: 'Menos de 2 h' },
              { id: '2-5', label: '2–5 h' },
              { id: '5-10', label: '5–10 h' },
              { id: 'mas-10', label: 'Más de 10 h' },
            ],
          },
        ],
      },
      {
        id: 'plazos',
        title: 'Plazos y presupuesto',
        groups: [
          {
            key: 'plazo',
            legend: 'Plazo',
            multi: false,
            required: true,
            options: [
              { id: 'ya', label: 'Lo antes posible' },
              { id: '1-3-meses', label: 'En 1–3 meses' },
              { id: 'explorando', label: 'Sin prisa, estoy explorando' },
            ],
          },
          {
            key: 'presupuesto',
            legend: 'Presupuesto',
            multi: false,
            required: true,
            options: [
              // Rangos provisionales: se pueden cambiar aquí sin tocar nada más.
              { id: 'menos-1500', label: 'Menos de 1.500 €' },
              { id: '1500-5000', label: '1.500 – 5.000 €' },
              { id: 'mas-5000', label: 'Más de 5.000 €' },
              { id: 'no-se', label: 'Aún no lo sé' },
            ],
          },
        ],
      },
      { id: 'contacto', title: '¿Cómo te contactamos?', groups: [] },
    ],
    contactFields: {
      nombre: 'Nombre',
      email: 'Email',
      negocio: 'Nombre del negocio o web',
      telefono: 'Teléfono',
      notas: '¿Algo más que debamos saber?',
    },
    result: {
      title: (name) => `Gracias, ${name}. Este es tu punto de partida.`,
      recommendations: 'Lo que te recomendamos',
      summary: 'Lo que nos has contado',
      closing: 'Te escribimos en menos de 24 horas hábiles.',
      // Hasta que se conecte el envío (T17), la pantalla final avisa de que no se envía nada.
      notConnected:
        'Esta versión todavía no envía tus respuestas: el envío se conectará cuando DIV tenga su correo propio.',
      sendError: 'No pudimos enviar tus respuestas. Inténtalo de nuevo en unos minutos.',
    },
    errors: {
      nombre: 'Escribe tu nombre.',
      email: 'Escribe tu correo electrónico.',
      emailFormat: 'Revisa el correo: debe tener el formato nombre@dominio.com.',
      privacidad: 'Para continuar, acepta el aviso de privacidad.',
      pickOne: (legend) => `Elige una opción en «${legend}» para continuar.`,
      pickAtLeastOne: 'Marca al menos una opción para continuar.',
    },
    summaryLabels: {
      tipo: 'Tipo de negocio',
      sector: 'Sector',
      situacion: 'Situación digital',
      objetivos: 'Quieres conseguir',
      tareas: 'Tareas que te roban tiempo',
      horas: 'Horas a la semana',
      plazo: 'Plazo',
      presupuesto: 'Presupuesto',
      nombre: 'Nombre',
      email: 'Email',
      negocio: 'Negocio o web',
      telefono: 'Teléfono',
      notas: 'Algo más',
    },
    listAnd: 'y',
    reasons: {
      webSinWeb:
        'Todavía no tienes web: crearla es el primer paso para que te encuentren y te conozcan.',
      webMejorable:
        'Tienes web pero no te convence: la mejoramos para que sea rápida y fácil de actualizar.',
      webCrecer:
        'Tu web funciona y quieres crecer: la ampliamos y la ajustamos a lo que buscas.',
      webGoogleClientes:
        'Quieres que te encuentren en Google y conseguir más clientes: una web clara es la base.',
      webGoogle:
        'Quieres que te encuentren en Google: una web rápida y bien hecha es el primer paso.',
      webClientes:
        'Quieres conseguir más clientes: una web clara hace que te conozcan y te contacten con facilidad.',
      autoTareas: (list, hours) =>
        `Has marcado ${list} entre lo que más tiempo te roba: se puede dejar en manos de una automatización.${hours}`,
      autoHoras: (hours) => ` Calculas ${hours} a la semana.`,
      autoTiempo:
        'Quieres ahorrar tiempo en tareas repetitivas: una automatización las hace por ti.',
      autoReservas:
        'Quieres gestionar reservas o citas sin hacerlo a mano: podemos automatizar los avisos y las respuestas.',
      autoHerramientas:
        'Usas muchas herramientas sueltas: las conectamos para que compartan los datos sin copiar y pegar.',
      diaDatos:
        'Quieres ordenar tus clientes y datos: una solución a medida los reúne en un solo sitio.',
      diaApp:
        'Quieres una app para tus clientes: lo vemos contigo y la hacemos a medida.',
      diaFacturas: (list) =>
        `Te quitan tiempo ${list}: una solución a tu medida lo simplifica.`,
      iaQuiere:
        'Quieres usar IA en tu negocio: un asistente puede atender y responder dudas por ti.',
      iaMensajes:
        'Responder emails y WhatsApp te roba tiempo: un asistente puede contestar las dudas más habituales.',
      fallback:
        'Es un buen punto de partida: una web clara que cuente lo que haces y facilite que te contacten.',
    },
  },
  contact: {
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
      nombre: 'Nombre',
      email: 'Email',
      mensaje: 'Mensaje breve',
      errors: {
        nombre: 'Escribe tu nombre.',
        email: 'Escribe tu correo electrónico.',
        emailFormat: 'Revisa el correo: debe tener el formato nombre@dominio.com.',
        mensaje: 'Cuéntanos brevemente qué necesitas.',
        privacidad: 'Para escribirnos, acepta el aviso de privacidad.',
      },
    },
  },
  footer: {
    copyright: '© 2026 DIV · Digital Partners',
    sections: 'Secciones',
    legal: 'Legal',
    privacy: 'Aviso de privacidad (pendiente)',
    language: 'Idioma',
  },
}
