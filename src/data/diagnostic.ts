/*
 * Preguntas del diagnóstico digital. Para cambiar una pregunta, una opción o un
 * rango, edita aquí: la lógica (src/lib/ui/diagnostic.ts) y los componentes la
 * leen de este archivo. Los `id` de las opciones los usan las reglas de
 * recomendación: si cambias uno, cámbialo también allí.
 */

export interface Option {
  id: string
  label: string
}

export type SingleKey = 'tipo' | 'sector' | 'horas' | 'plazo' | 'presupuesto'
export type MultiKey = 'situacion' | 'objetivos' | 'tareas'

interface GroupBase {
  legend: string
  required: boolean
  options: Option[]
  /** Oculta la leyenda a la vista (sigue anunciándose) cuando repite el título del paso. */
  hideLegend?: boolean
}

export type Group =
  | (GroupBase & { key: SingleKey; multi: false })
  | (GroupBase & { key: MultiKey; multi: true })

export interface Step {
  id: string
  title: string
  /** Vacío en el último paso, que es el de los datos de contacto. */
  groups: Group[]
}

export const diagnosticSteps: Step[] = [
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
  {
    id: 'contacto',
    title: '¿Cómo te contactamos?',
    groups: [],
  },
]

export const TOTAL_STEPS = diagnosticSteps.length

/** Todos los grupos de preguntas, para buscar etiquetas por clave e id. */
export const diagnosticGroups: Group[] = diagnosticSteps.flatMap((s) => s.groups)
