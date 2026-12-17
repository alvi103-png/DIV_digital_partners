/**
 * Lógica del diagnóstico digital: validación por paso, recomendación y resumen.
 * Lógica pura, sin React. Las preguntas salen de src/data/diagnostic.ts.
 */
import { diagnosticGroups, diagnosticSteps, TOTAL_STEPS } from '../../data/diagnostic'
import type { MultiKey, SingleKey } from '../../data/diagnostic'
import { EMAIL } from './contactForm'

export interface DiagnosticAnswers
  extends Record<SingleKey, string>, Record<MultiKey, string[]> {
  nombre: string
  email: string
  negocio: string
  telefono: string
  notas: string
  privacidad: boolean
}

export type DiagnosticErrors = Partial<Record<string, string>>

export const emptyAnswers: DiagnosticAnswers = {
  tipo: '',
  sector: '',
  situacion: [],
  horas: '',
  plazo: '',
  presupuesto: '',
  objetivos: [],
  tareas: [],
  nombre: '',
  email: '',
  negocio: '',
  telefono: '',
  notas: '',
  privacidad: false,
}

/** Marca o desmarca un id de una lista sin modificarla. */
export function toggle(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
}

/** Errores del paso `index` (empieza en 0). Vacío si todo está bien. */
export function validateStep(index: number, a: DiagnosticAnswers): DiagnosticErrors {
  const errors: DiagnosticErrors = {}
  if (index === TOTAL_STEPS - 1) {
    if (!a.nombre.trim()) errors.nombre = 'Escribe tu nombre.'
    if (!a.email.trim()) errors.email = 'Escribe tu correo electrónico.'
    else if (!EMAIL.test(a.email.trim()))
      errors.email = 'Revisa el correo: debe tener el formato nombre@dominio.com.'
    if (!a.privacidad)
      errors.privacidad = 'Para continuar, acepta el aviso de privacidad.'
    return errors
  }
  for (const g of diagnosticSteps[index]?.groups ?? []) {
    if (!g.required) continue
    if (g.multi) {
      if (a[g.key].length === 0)
        errors[g.key] = 'Marca al menos una opción para continuar.'
    } else if (!a[g.key]) {
      errors[g.key] = `Elige una opción en «${g.legend}» para continuar.`
    }
  }
  return errors
}

/** Etiqueta visible de una opción a partir de su clave e id. */
export function labelOf(key: SingleKey | MultiKey, id: string): string {
  return (
    diagnosticGroups.find((g) => g.key === key)?.options.find((o) => o.id === id)
      ?.label ?? ''
  )
}

function labelsOf(key: MultiKey, ids: string[]): string[] {
  return ids.map((id) => labelOf(key, id)).filter(Boolean)
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)

function joinList(items: string[]): string {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}`
}

/** Ids de los servicios. Coinciden con las tarjetas de `features` en content.tsx. */
export type ServiceId = 'web' | 'automatizaciones' | 'dia-a-dia' | 'ia'

export interface Recommendation {
  service: ServiceId
  /** Frase que explica el porqué según lo que la persona ha respondido. */
  why: string
}

type Reason = (a: DiagnosticAnswers) => string | undefined

const has = (list: string[], ...ids: string[]) => ids.some((id) => list.includes(id))

const reasons: Record<ServiceId, Reason[]> = {
  web: [
    (a) =>
      has(a.situacion, 'sin-web')
        ? 'Todavía no tienes web: crearla es el primer paso para que te encuentren y te conozcan.'
        : undefined,
    (a) =>
      has(a.situacion, 'web-mejorable')
        ? 'Tienes web pero no te convence: la mejoramos para que sea rápida y fácil de actualizar.'
        : undefined,
    (a) =>
      has(a.situacion, 'web-mas')
        ? 'Tu web funciona y quieres crecer: la ampliamos y la ajustamos a lo que buscas.'
        : undefined,
    (a) =>
      has(a.objetivos, 'google') && has(a.objetivos, 'clientes')
        ? 'Quieres que te encuentren en Google y conseguir más clientes: una web clara es la base.'
        : undefined,
    (a) =>
      has(a.objetivos, 'google')
        ? 'Quieres que te encuentren en Google: una web rápida y bien hecha es el primer paso.'
        : undefined,
    (a) =>
      has(a.objetivos, 'clientes')
        ? 'Quieres conseguir más clientes: una web clara hace que te conozcan y te contacten con facilidad.'
        : undefined,
  ],
  automatizaciones: [
    (a) => {
      if (a.tareas.length === 0) return undefined
      const horas = a.horas
        ? ` Calculas ${lower(labelOf('horas', a.horas))} a la semana.`
        : ''
      const lista = joinList(labelsOf('tareas', a.tareas).map(lower))
      return `Has marcado ${lista} entre lo que más tiempo te roba: se puede dejar en manos de una automatización.${horas}`
    },
    (a) =>
      has(a.objetivos, 'tiempo')
        ? 'Quieres ahorrar tiempo en tareas repetitivas: una automatización las hace por ti.'
        : undefined,
    (a) =>
      has(a.objetivos, 'reservas')
        ? 'Quieres gestionar reservas o citas sin hacerlo a mano: podemos automatizar los avisos y las respuestas.'
        : undefined,
    (a) =>
      has(a.situacion, 'herramientas')
        ? 'Usas muchas herramientas sueltas: las conectamos para que compartan los datos sin copiar y pegar.'
        : undefined,
  ],
  'dia-a-dia': [
    (a) =>
      has(a.objetivos, 'datos')
        ? 'Quieres ordenar tus clientes y datos: una solución a medida los reúne en un solo sitio.'
        : undefined,
    (a) =>
      has(a.objetivos, 'app')
        ? 'Quieres una app para tus clientes: lo vemos contigo y la hacemos a medida.'
        : undefined,
    (a) => {
      const ids = a.tareas.filter((t) => t === 'facturas' || t === 'seguimiento')
      if (ids.length === 0) return undefined
      const lista = joinList(labelsOf('tareas', ids).map(lower))
      return `Te quitan tiempo ${lista}: una solución a tu medida lo simplifica.`
    },
  ],
  ia: [
    (a) =>
      has(a.objetivos, 'ia')
        ? 'Quieres usar IA en tu negocio: un asistente puede atender y responder dudas por ti.'
        : undefined,
    (a) =>
      has(a.tareas, 'mensajes')
        ? 'Responder emails y WhatsApp te roba tiempo: un asistente puede contestar las dudas más habituales.'
        : undefined,
  ],
}

const FALLBACK =
  'Es un buen punto de partida: una web clara que cuente lo que haces y facilite que te contacten.'

const order: ServiceId[] = ['web', 'automatizaciones', 'dia-a-dia', 'ia']

/** Servicios que encajan con las respuestas, siempre en el orden del catálogo. */
export function recommend(a: DiagnosticAnswers): Recommendation[] {
  const found = order.flatMap((service) => {
    const why = reasons[service].map((r) => r(a)).find(Boolean)
    return why ? [{ service, why }] : []
  })
  return found.length > 0 ? found : [{ service: 'web', why: FALLBACK }]
}

export interface SummaryRow {
  label: string
  value: string
}

/** Resumen legible de las respuestas, sin filas vacías. */
export function summarize(a: DiagnosticAnswers): SummaryRow[] {
  const rows: SummaryRow[] = [
    { label: 'Tipo de negocio', value: labelOf('tipo', a.tipo) },
    { label: 'Sector', value: labelOf('sector', a.sector) },
    { label: 'Situación digital', value: labelsOf('situacion', a.situacion).join(', ') },
    { label: 'Quieres conseguir', value: labelsOf('objetivos', a.objetivos).join(', ') },
    {
      label: 'Tareas que te roban tiempo',
      value: labelsOf('tareas', a.tareas).join(', '),
    },
    { label: 'Horas a la semana', value: labelOf('horas', a.horas) },
    { label: 'Plazo', value: labelOf('plazo', a.plazo) },
    { label: 'Presupuesto', value: labelOf('presupuesto', a.presupuesto) },
    { label: 'Nombre', value: a.nombre.trim() },
    { label: 'Email', value: a.email.trim() },
    { label: 'Negocio o web', value: a.negocio.trim() },
    { label: 'Teléfono', value: a.telefono.trim() },
    { label: 'Algo más', value: a.notas.trim() },
  ]
  return rows.filter((r) => r.value)
}
