/*
 * Textos en català. Mateixa forma que es.ts (el de referència). Escrits per
 * Claude i pendents de revisió per una persona catalanoparlant abans de publicar.
 */
import type { Messages } from './types'

export const ca: Messages = {
  meta: {
    title: 'DIV · Digital Partners | Webs, automatitzacions i IA',
    description:
      'Pàgines web, automatitzacions i intel·ligència artificial per a negocis que volen créixer sense complicar-se.',
  },
  notFound: {
    title: 'No trobem aquesta pàgina',
    text: 'L’adreça no existeix o ha canviat.',
    link: 'Anar a l’inici',
  },
  ui: {
    skipLink: 'Saltar al contingut',
    mainNav: 'Principal',
    home: 'DIV Digital Partners, anar a l’inici',
    backToTop: 'Tornar a l’inici de la pàgina',
    pauseMotion: 'Pausar les animacions',
    resumeMotion: 'Reprendre les animacions',
    photosOf: (title) => `Fotos de ${title}`,
    carouselRole: 'carrusel',
    cardRole: 'targeta',
    deckHint: 'Fes servir les fletxes esquerra i dreta per canviar de targeta.',
    deckLive: (n, total, title) => `Targeta ${n} de ${total}: ${title}`,
    cardLabel: (n, total, title) => `${n} de ${total}: ${title}`,
    dotLabel: (n, total) => `Anar a la targeta ${n} de ${total}`,
    contactCta: 'Explica’ns el teu projecte',
    optional: '(opcional)',
    stepOf: (n, total) => `Pas ${n} de ${total}`,
    language: 'Idioma',
  },
  nav: {
    servicios: 'Serveis',
    proceso: 'Procés',
    nosotras: 'Nosaltres',
    contacto: 'Contacte',
  },
  hero: {
    title: ['Idees diferents.', 'Solucions reals.'],
    text: 'Pàgines web, automatitzacions i intel·ligència artificial per a negocis que volen créixer sense complicar-se.',
    cta: 'Explica’ns el teu projecte',
    note: 'Et responem en menys de 24 hores hàbils.',
  },
  audience: {
    title: 'Per a qui treballem',
    items: ['Pimes', 'Autònoms', 'Espanya', 'Llatinoamèrica', 'Treball en remot'],
  },
  teamPhotoAlts: [
    'La Viviana somrient davant d’una paret de plantes',
    'La Viviana i la Damaris al Hackbarna',
    'La Damaris somrient amb la platja de Barcelona de fons',
    'La Viviana i la Damaris treballant amb els portàtils en un hackathon',
    'La Damaris i la Viviana al Meridian 2026 de Lisboa',
  ],
  features: {
    servicios: {
      title: ['Tot el digital del teu negoci', 'en un sol lloc'],
      text: 'Tria un servei o combina’ls. Tots estan pensats per funcionar junts.',
      deckLabel: 'Serveis de DIV',
      cards: {
        web: {
          title: ['Pàgines web'],
          text: 'Creem la teva web o millorem la que ja tens, perquè sigui ràpida i fàcil d’actualitzar.',
        },
        automatizaciones: {
          title: ['Automatitzacions'],
          text: 'Menys tasques repetides: arriba un formulari, es desa a la teva llista de clients i surt la resposta per WhatsApp.',
        },
        'dia-a-dia': {
          title: ['Solucions per', 'al dia a dia'],
          text: 'Solucions digitals a mida per simplificar la gestió del teu negoci.',
        },
        ia: {
          title: ['Intel·ligència', 'artificial'],
          text: 'Un assistent que atén per tu, respon dubtes i proposa horaris als teus clients.',
        },
      },
    },
    proceso: {
      title: ['Quatre passos', 'Sense sorpreses'],
      deckLabel: 'Procés de treball',
      cards: {
        escuchamos: {
          title: ['1. Escoltem'],
          text: 'Una trucada per entendre el teu negoci i les teves metes.',
        },
        proponemos: {
          title: ['2. Proposem'],
          text: 'Solució, terminis i preu clars des de l’inici.',
        },
        construimos: {
          title: ['3. Construïm'],
          text: 'Avenços setmanals que pots veure i comentar.',
        },
        crecemos: {
          title: ['4. Creixem'],
          text: 'Mesurem, ajustem i continuem al teu costat.',
        },
      },
    },
    nosotras: {
      title: ['Viviana', 'Damaris'],
      text: 'Dues sòcies que uneixen disseny, tecnologia i estratègia.',
    },
  },
  highlight: {
    plain: 'Parlem clar i construïm',
    accent: 'solucions que de debò fas servir.',
  },
  illustrations: {
    web: 'Tres finestres de navegador apilades, que representen pàgines web',
    automatizaciones:
      'Un formulari que es desa en una llista de clients i genera un missatge de resposta',
    diaADia: 'Una llista de tasques del dia, algunes ja fetes',
    asistente: 'Una conversa en què un assistent respon una pregunta d’un client',
    escuchamos:
      'Dos globus de diàleg que es responen, com una trucada per escoltar el client',
    proponemos:
      'Un document amb la solució, els terminis i el preu, marcat com a acceptat',
    construimos: 'Quatre blocs que pugen com esglaons, un per cada avenç setmanal',
    crecemos: 'Un gràfic de línia que puja amb el temps',
  },
  diagnostic: {
    title: 'No saps per on començar? Comencem per escoltar-te.',
    text: 'Respon 6 preguntes senzilles sobre el teu negoci i et direm què et convé més. Sense tecnicismes i sense compromís.',
    cta: 'Fer el diagnòstic',
    back: 'Enrere',
    next: 'Següent',
    finish: 'Veure el meu punt de partida',
    restart: 'Tornar a començar',
    requiredNote: 'Els camps amb * són obligatoris.',
    steps: [
      {
        id: 'negocio',
        title: 'Primer, explica’ns sobre el teu negoci',
        groups: [
          {
            key: 'tipo',
            legend: 'Tipus de negoci',
            multi: false,
            required: true,
            options: [
              { id: 'autonomo', label: 'Autònom/a' },
              { id: 'pyme', label: 'Pime' },
              { id: 'empieza', label: 'Projecte que comença' },
              { id: 'trayectoria', label: 'Empresa amb anys de trajectòria' },
            ],
          },
          {
            key: 'sector',
            legend: 'Sector',
            multi: false,
            required: true,
            options: [
              { id: 'restauracion', label: 'Restauració' },
              { id: 'salud', label: 'Salut i benestar' },
              { id: 'comercio', label: 'Comerç' },
              { id: 'servicios', label: 'Serveis professionals' },
              { id: 'educacion', label: 'Educació i formació' },
              { id: 'turismo', label: 'Turisme' },
              { id: 'otro', label: 'Altres' },
            ],
          },
        ],
      },
      {
        id: 'situacion',
        title: 'On ets avui en el digital?',
        groups: [
          {
            key: 'situacion',
            legend: 'La teva situació digital (pots marcar-ne diverses)',
            multi: true,
            required: true,
            hideLegend: true,
            options: [
              { id: 'sin-web', label: 'Encara no tinc web' },
              { id: 'web-mejorable', label: 'Tinc web, però no m’acaba de convèncer' },
              { id: 'web-mas', label: 'La meva web funciona i vull créixer' },
              { id: 'herramientas', label: 'Faig servir moltes eines soltes' },
            ],
          },
        ],
      },
      {
        id: 'objetivos',
        title: 'Què t’agradaria aconseguir?',
        groups: [
          {
            key: 'objetivos',
            legend: 'El que t’agradaria aconseguir (pots marcar-ne diverses)',
            multi: true,
            required: true,
            hideLegend: true,
            options: [
              { id: 'google', label: 'Que em trobin a Google' },
              { id: 'clientes', label: 'Aconseguir més clients' },
              { id: 'tiempo', label: 'Estalviar temps en tasques repetitives' },
              { id: 'reservas', label: 'Gestionar reserves o cites' },
              { id: 'datos', label: 'Ordenar clients i dades' },
              { id: 'ia', label: 'Fer servir IA al meu negoci' },
              { id: 'app', label: 'Una app per als meus clients' },
            ],
          },
        ],
      },
      {
        id: 'tareas',
        title: 'Quines tasques et prenen més temps?',
        groups: [
          {
            key: 'tareas',
            legend: 'Tasques que et prenen més temps (pots marcar-ne diverses)',
            multi: true,
            required: false,
            options: [
              { id: 'mensajes', label: 'Respondre correus i WhatsApp' },
              { id: 'citas', label: 'Agendar cites' },
              { id: 'facturas', label: 'Factures i pressupostos' },
              { id: 'redes', label: 'Publicar a les xarxes' },
              { id: 'copiar', label: 'Passar dades d’una eina a una altra' },
              { id: 'seguimiento', label: 'Fer seguiment de clients' },
            ],
          },
          {
            key: 'horas',
            legend: 'Hores a la setmana',
            multi: false,
            required: false,
            options: [
              { id: 'menos-2', label: 'Menys de 2 h' },
              { id: '2-5', label: '2–5 h' },
              { id: '5-10', label: '5–10 h' },
              { id: 'mas-10', label: 'Més de 10 h' },
            ],
          },
        ],
      },
      {
        id: 'plazos',
        title: 'Terminis i pressupost',
        groups: [
          {
            key: 'plazo',
            legend: 'Termini',
            multi: false,
            required: true,
            options: [
              { id: 'ya', label: 'Com més aviat millor' },
              { id: '1-3-meses', label: 'En 1–3 mesos' },
              { id: 'explorando', label: 'Sense pressa, estic explorant' },
            ],
          },
          {
            key: 'presupuesto',
            legend: 'Pressupost',
            multi: false,
            required: true,
            options: [
              // Rangs provisionals: es poden canviar aquí sense tocar res més.
              { id: 'menos-1500', label: 'Menys de 1.500 €' },
              { id: '1500-5000', label: '1.500 – 5.000 €' },
              { id: 'mas-5000', label: 'Més de 5.000 €' },
              { id: 'no-se', label: 'Encara no ho sé' },
            ],
          },
        ],
      },
      { id: 'contacto', title: 'Com ens posem en contacte amb tu?', groups: [] },
    ],
    contactFields: {
      nombre: 'Nom',
      email: 'Correu electrònic',
      negocio: 'Nom del negoci o web',
      telefono: 'Telèfon',
      notas: 'Alguna cosa més que hàgim de saber?',
    },
    result: {
      title: (name) => `Gràcies, ${name}. Aquest és el teu punt de partida.`,
      recommendations: 'El que et recomanem',
      summary: 'El que ens has explicat',
      closing: 'T’escrivim en menys de 24 hores hàbils.',
      notConnected:
        'Aquesta versió encara no envia les teves respostes: l’enviament es connectarà quan DIV tingui el seu propi correu.',
      sendError:
        'No hem pogut enviar les teves respostes. Torna-ho a provar d’aquí a uns minuts.',
    },
    errors: {
      nombre: 'Escriu el teu nom.',
      email: 'Escriu el teu correu electrònic.',
      emailFormat: 'Revisa el correu: ha de tenir el format nom@domini.com.',
      privacidad: 'Per continuar, accepta l’avís de privacitat.',
      pickOne: (legend) => `Tria una opció a «${legend}» per continuar.`,
      pickAtLeastOne: 'Marca almenys una opció per continuar.',
    },
    summaryLabels: {
      tipo: 'Tipus de negoci',
      sector: 'Sector',
      situacion: 'Situació digital',
      objetivos: 'Vols aconseguir',
      tareas: 'Tasques que et prenen temps',
      horas: 'Hores a la setmana',
      plazo: 'Termini',
      presupuesto: 'Pressupost',
      nombre: 'Nom',
      email: 'Correu electrònic',
      negocio: 'Negoci o web',
      telefono: 'Telèfon',
      notas: 'Alguna cosa més',
    },
    listAnd: 'i',
    reasons: {
      webSinWeb:
        'Encara no tens web: crear-la és el primer pas perquè et trobin i et coneguin.',
      webMejorable:
        'Tens web però no t’acaba de convèncer: la millorem perquè sigui ràpida i fàcil d’actualitzar.',
      webCrecer:
        'La teva web funciona i vols créixer: l’ampliem i l’ajustem a allò que busques.',
      webGoogleClientes:
        'Vols que et trobin a Google i aconseguir més clients: una web clara és la base.',
      webGoogle:
        'Vols que et trobin a Google: una web ràpida i ben feta és el primer pas.',
      webClientes:
        'Vols aconseguir més clients: una web clara fa que et coneguin i et contactin amb facilitat.',
      autoTareas: (list, hours) =>
        `Entre el que més temps et pren has marcat ${list}: es pot deixar en mans d’una automatització.${hours}`,
      autoHoras: (hours) => ` Calcules ${hours} a la setmana.`,
      autoTiempo:
        'Vols estalviar temps en tasques repetitives: una automatització les fa per tu.',
      autoReservas:
        'Vols gestionar reserves o cites sense fer-ho a mà: podem automatitzar els avisos i les respostes.',
      autoHerramientas:
        'Fas servir moltes eines soltes: les connectem perquè comparteixin les dades sense copiar i enganxar.',
      diaDatos:
        'Vols ordenar els teus clients i dades: una solució a mida els reuneix en un sol lloc.',
      diaApp: 'Vols una app per als teus clients: ho veiem amb tu i la fem a mida.',
      diaFacturas: (list) =>
        `Et prenen temps ${list}: una solució a la teva mida ho simplifica.`,
      iaQuiere:
        'Vols fer servir IA al teu negoci: un assistent pot atendre i respondre dubtes per tu.',
      iaMensajes:
        'Respondre correus i WhatsApp et pren temps: un assistent pot contestar els dubtes més habituals.',
      fallback:
        'És un bon punt de partida: una web clara que expliqui el que fas i faciliti que et contactin.',
    },
  },
  contact: {
    intro: {
      title: 'Comença explicant-nos què necessites',
      text: 'Et responem en menys de 24 hores hàbils.',
    },
    form: {
      title: 'Parlem del teu projecte?',
      submit: 'Vull que em contactin',
      privacy: 'Accepto l’avís de privacitat (pendent de redactar)',
      notConnected:
        'Gràcies. Aquesta versió encara no envia missatges: l’enviament es connectarà quan DIV tingui el seu propi correu.',
      nombre: 'Nom',
      email: 'Correu electrònic',
      mensaje: 'Missatge breu',
      errors: {
        nombre: 'Escriu el teu nom.',
        email: 'Escriu el teu correu electrònic.',
        emailFormat: 'Revisa el correu: ha de tenir el format nom@domini.com.',
        mensaje: 'Explica’ns breument què necessites.',
        privacidad: 'Per escriure’ns, accepta l’avís de privacitat.',
      },
    },
  },
  footer: {
    copyright: '© 2026 DIV · Digital Partners',
    sections: 'Seccions',
    legal: 'Legal',
    privacy: 'Avís de privacitat (pendent)',
    language: 'Idioma',
  },
}
