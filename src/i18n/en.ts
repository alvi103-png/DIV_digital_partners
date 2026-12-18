/*
 * English texts. Same shape as es.ts (the reference). Written by Claude and
 * pending a review by a native speaker before publishing.
 */
import type { Messages } from './types'

export const en: Messages = {
  meta: {
    title: 'DIV · Digital Partners | Websites, automations and AI',
    description:
      'Websites, automations and artificial intelligence for businesses that want to grow without the hassle.',
  },
  notFound: {
    title: 'We could not find this page',
    text: 'The address does not exist or has changed.',
    link: 'Go to the home page',
  },
  ui: {
    skipLink: 'Skip to content',
    mainNav: 'Main',
    home: 'DIV Digital Partners, go to the top',
    backToTop: 'Back to the top of the page',
    pauseMotion: 'Pause animations',
    resumeMotion: 'Resume animations',
    photosOf: (title) => `Photos of ${title}`,
    carouselRole: 'carousel',
    cardRole: 'card',
    deckHint: 'Use the left and right arrow keys to change card.',
    deckLive: (n, total, title) => `Card ${n} of ${total}: ${title}`,
    cardLabel: (n, total, title) => `${n} of ${total}: ${title}`,
    dotLabel: (n, total) => `Go to card ${n} of ${total}`,
    contactCta: 'Tell us about your project',
    optional: '(optional)',
    stepOf: (n, total) => `Step ${n} of ${total}`,
    language: 'Language',
  },
  nav: {
    servicios: 'Services',
    proceso: 'Process',
    nosotras: 'About us',
    contacto: 'Contact',
  },
  hero: {
    title: ['Different ideas.', 'Real solutions.'],
    text: 'Websites, automations and artificial intelligence for businesses that want to grow without the hassle.',
    cta: 'Tell us about your project',
    note: 'We reply within 24 business hours.',
  },
  audience: {
    title: 'Who we work with',
    items: ['Small businesses', 'Freelancers', 'Spain', 'Latin America', 'Remote work'],
  },
  teamPhotoAlts: [
    'Viviana smiling in front of a wall of plants',
    'Viviana and Damaris at Hackbarna',
    'Damaris smiling with the Barcelona beach behind her',
    'Viviana and Damaris working on their laptops at a hackathon',
    'Damaris and Viviana at Meridian 2026 in Lisbon',
  ],
  features: {
    servicios: {
      title: ['Everything digital for your business', 'in one place'],
      text: 'Pick one service or combine them. They are all designed to work together.',
      deckLabel: 'DIV services',
      cards: {
        web: {
          title: ['Websites'],
          text: 'We build your website or improve the one you have, so it is fast and easy to update.',
        },
        automatizaciones: {
          title: ['Automations'],
          text: 'Fewer repetitive tasks: a form comes in, it is saved to your client list and the reply goes out on WhatsApp.',
        },
        'dia-a-dia': {
          title: ['Everyday', 'solutions'],
          text: 'Custom digital solutions that simplify how you run your business.',
        },
        ia: {
          title: ['Artificial', 'intelligence'],
          text: 'An assistant that answers for you, handles questions and suggests times to your clients.',
        },
      },
    },
    proceso: {
      title: ['Four steps', 'No surprises'],
      deckLabel: 'How we work',
      cards: {
        escuchamos: {
          title: ['1. We listen'],
          text: 'A call to understand your business and your goals.',
        },
        proponemos: {
          title: ['2. We propose'],
          text: 'A clear solution, timeline and price from the start.',
        },
        construimos: {
          title: ['3. We build'],
          text: 'Weekly progress you can see and comment on.',
        },
        crecemos: {
          title: ['4. We grow'],
          text: 'We measure, adjust and stay by your side.',
        },
      },
    },
    nosotras: {
      title: ['Viviana', 'Damaris'],
      text: 'Two partners who bring together design, technology and strategy.',
    },
  },
  highlight: {
    plain: 'We speak plainly and build',
    accent: 'solutions you actually use.',
  },
  illustrations: {
    web: 'Three stacked browser windows, representing websites',
    automatizaciones:
      'A form that is saved to a client list and generates a reply message',
    diaADia: 'A list of the day’s tasks, some of them already done',
    asistente: 'A conversation in which an assistant answers a client’s question',
    escuchamos:
      'Two speech bubbles answering each other, like a call to listen to the client',
    proponemos:
      'A document with the solution, the timeline and the price, marked as accepted',
    construimos: 'Four blocks rising like steps, one for each weekly update',
    crecemos: 'A line chart that rises over time',
  },
  diagnostic: {
    title: 'Not sure where to start? Let’s start by listening to you.',
    text: 'Answer 6 simple questions about your business and we will tell you what suits you best. No jargon and no commitment.',
    cta: 'Take the diagnostic',
    back: 'Back',
    next: 'Next',
    finish: 'See my starting point',
    restart: 'Start over',
    requiredNote: 'Fields marked with * are required.',
    steps: [
      {
        id: 'negocio',
        title: 'First, tell us about your business',
        groups: [
          {
            key: 'tipo',
            legend: 'Type of business',
            multi: false,
            required: true,
            options: [
              { id: 'autonomo', label: 'Freelancer' },
              { id: 'pyme', label: 'Small business' },
              { id: 'empieza', label: 'Project just starting' },
              { id: 'trayectoria', label: 'Company with years of experience' },
            ],
          },
          {
            key: 'sector',
            legend: 'Sector',
            multi: false,
            required: true,
            options: [
              { id: 'restauracion', label: 'Food and drink' },
              { id: 'salud', label: 'Health and wellbeing' },
              { id: 'comercio', label: 'Retail' },
              { id: 'servicios', label: 'Professional services' },
              { id: 'educacion', label: 'Education and training' },
              { id: 'turismo', label: 'Tourism' },
              { id: 'otro', label: 'Other' },
            ],
          },
        ],
      },
      {
        id: 'situacion',
        title: 'Where are you today with digital?',
        groups: [
          {
            key: 'situacion',
            legend: 'Your digital situation (you can tick several)',
            multi: true,
            required: true,
            hideLegend: true,
            options: [
              { id: 'sin-web', label: 'I don’t have a website yet' },
              {
                id: 'web-mejorable',
                label: 'I have a website, but I’m not happy with it',
              },
              { id: 'web-mas', label: 'My website works and I want to grow' },
              { id: 'herramientas', label: 'I use lots of separate tools' },
            ],
          },
        ],
      },
      {
        id: 'objetivos',
        title: 'What would you like to achieve?',
        groups: [
          {
            key: 'objetivos',
            legend: 'What you would like to achieve (you can tick several)',
            multi: true,
            required: true,
            hideLegend: true,
            options: [
              { id: 'google', label: 'Be found on Google' },
              { id: 'clientes', label: 'Get more clients' },
              { id: 'tiempo', label: 'Save time on repetitive tasks' },
              { id: 'reservas', label: 'Manage bookings or appointments' },
              { id: 'datos', label: 'Organise clients and data' },
              { id: 'ia', label: 'Use AI in my business' },
              { id: 'app', label: 'An app for my clients' },
            ],
          },
        ],
      },
      {
        id: 'tareas',
        title: 'Which tasks take most of your time?',
        groups: [
          {
            key: 'tareas',
            legend: 'Tasks that take the most time (you can tick several)',
            multi: true,
            required: false,
            options: [
              { id: 'mensajes', label: 'Answering emails and WhatsApp' },
              { id: 'citas', label: 'Scheduling appointments' },
              { id: 'facturas', label: 'Invoices and quotes' },
              { id: 'redes', label: 'Posting on social media' },
              { id: 'copiar', label: 'Moving data from one tool to another' },
              { id: 'seguimiento', label: 'Following up with clients' },
            ],
          },
          {
            key: 'horas',
            legend: 'Hours per week',
            multi: false,
            required: false,
            options: [
              { id: 'menos-2', label: 'Less than 2 h' },
              { id: '2-5', label: '2–5 h' },
              { id: '5-10', label: '5–10 h' },
              { id: 'mas-10', label: 'More than 10 h' },
            ],
          },
        ],
      },
      {
        id: 'plazos',
        title: 'Timeline and budget',
        groups: [
          {
            key: 'plazo',
            legend: 'Timeline',
            multi: false,
            required: true,
            options: [
              { id: 'ya', label: 'As soon as possible' },
              { id: '1-3-meses', label: 'In 1–3 months' },
              { id: 'explorando', label: 'No rush, I’m exploring' },
            ],
          },
          {
            key: 'presupuesto',
            legend: 'Budget',
            multi: false,
            required: true,
            options: [
              // Provisional ranges: change them here without touching anything else.
              { id: 'menos-1500', label: 'Less than €1,500' },
              { id: '1500-5000', label: '€1,500 – €5,000' },
              { id: 'mas-5000', label: 'More than €5,000' },
              { id: 'no-se', label: 'I don’t know yet' },
            ],
          },
        ],
      },
      { id: 'contacto', title: 'How can we reach you?', groups: [] },
    ],
    contactFields: {
      nombre: 'Name',
      email: 'Email',
      negocio: 'Business or website name',
      telefono: 'Phone',
      notas: 'Anything else we should know?',
    },
    result: {
      title: (name) => `Thank you, ${name}. This is your starting point.`,
      recommendations: 'What we recommend',
      summary: 'What you told us',
      closing: 'We will write to you within 24 business hours.',
      notConnected:
        'This version does not send your answers yet: sending will be connected once DIV has its own email.',
      sendError: 'We could not send your answers. Please try again in a few minutes.',
    },
    errors: {
      nombre: 'Enter your name.',
      email: 'Enter your email address.',
      emailFormat: 'Check the email: it must look like name@domain.com.',
      privacidad: 'To continue, accept the privacy notice.',
      pickOne: (legend) => `Choose an option in “${legend}” to continue.`,
      pickAtLeastOne: 'Tick at least one option to continue.',
    },
    summaryLabels: {
      tipo: 'Type of business',
      sector: 'Sector',
      situacion: 'Digital situation',
      objetivos: 'You want to achieve',
      tareas: 'Tasks that take your time',
      horas: 'Hours per week',
      plazo: 'Timeline',
      presupuesto: 'Budget',
      nombre: 'Name',
      email: 'Email',
      negocio: 'Business or website',
      telefono: 'Phone',
      notas: 'Anything else',
    },
    listAnd: 'and',
    reasons: {
      webSinWeb:
        'You don’t have a website yet: building one is the first step to being found and getting known.',
      webMejorable:
        'You have a website but you’re not happy with it: we improve it so it is fast and easy to update.',
      webCrecer:
        'Your website works and you want to grow: we extend it and tune it to what you are looking for.',
      webGoogleClientes:
        'You want to be found on Google and get more clients: a clear website is the foundation.',
      webGoogle:
        'You want to be found on Google: a fast, well-made website is the first step.',
      webClientes:
        'You want to get more clients: a clear website makes it easy for people to find you and get in touch.',
      autoTareas: (list, hours) =>
        `Among the tasks that take the most time you ticked ${list}: an automation can take care of them.${hours}`,
      autoHoras: (hours) => ` You estimate ${hours} per week.`,
      autoTiempo:
        'You want to save time on repetitive tasks: an automation does them for you.',
      autoReservas:
        'You want to manage bookings or appointments without doing it by hand: we can automate the reminders and replies.',
      autoHerramientas:
        'You use lots of separate tools: we connect them so they share data without copying and pasting.',
      diaDatos:
        'You want to organise your clients and data: a custom solution brings them together in one place.',
      diaApp:
        'You want an app for your clients: we work it out with you and build it to fit.',
      diaFacturas: (list) =>
        `${list.charAt(0).toUpperCase()}${list.slice(1)} take up your time: a solution made to fit your business simplifies it.`,
      iaQuiere:
        'You want to use AI in your business: an assistant can answer clients and handle their questions for you.',
      iaMensajes:
        'Answering emails and WhatsApp takes your time: an assistant can reply to the most common questions.',
      fallback:
        'A good starting point: a clear website that explains what you do and makes it easy to get in touch.',
    },
  },
  contact: {
    intro: {
      title: 'Start by telling us what you need',
      text: 'We reply within 24 business hours.',
    },
    form: {
      title: 'Shall we talk about your project?',
      submit: 'I’d like you to contact me',
      privacy: 'I accept the privacy notice (still to be written)',
      notConnected:
        'Thank you. This version does not send messages yet: sending will be connected once DIV has its own email.',
      nombre: 'Name',
      email: 'Email',
      mensaje: 'Short message',
      errors: {
        nombre: 'Enter your name.',
        email: 'Enter your email address.',
        emailFormat: 'Check the email: it must look like name@domain.com.',
        mensaje: 'Tell us briefly what you need.',
        privacidad: 'To write to us, accept the privacy notice.',
      },
    },
  },
  footer: {
    copyright: '© 2026 DIV · Digital Partners',
    sections: 'Sections',
    legal: 'Legal',
    privacy: 'Privacy notice (pending)',
    language: 'Language',
  },
}
