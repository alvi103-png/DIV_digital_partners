/**
 * Lógica del diagnóstico digital: validación por paso, recomendación y resumen.
 * Lógica pura, sin React. Las preguntas y todos los textos salen del idioma
 * (src/i18n/<idioma>.ts) y llegan como argumento `m`.
 */
import { TOTAL_STEPS } from '../../data/diagnostic'
import type { Group, MultiKey, SingleKey } from '../../data/diagnostic'
import type { Messages } from '../../i18n/types'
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
export function validateStep(
  index: number,
  a: DiagnosticAnswers,
  m: Messages,
): DiagnosticErrors {
  const t = m.diagnostic.errors
  const errors: DiagnosticErrors = {}
  if (index === TOTAL_STEPS - 1) {
    if (!a.nombre.trim()) errors.nombre = t.nombre
    if (!a.email.trim()) errors.email = t.email
    else if (!EMAIL.test(a.email.trim())) errors.email = t.emailFormat
    if (!a.privacidad) errors.privacidad = t.privacidad
    return errors
  }
  for (const g of m.diagnostic.steps[index]?.groups ?? []) {
    if (!g.required) continue
    if (g.multi) {
      if (a[g.key].length === 0) errors[g.key] = t.pickAtLeastOne
    } else if (!a[g.key]) {
      errors[g.key] = t.pickOne(g.legend)
    }
  }
  return errors
}

function groupsOf(m: Messages): Group[] {
  return m.diagnostic.steps.flatMap((step) => step.groups)
}

/** Etiqueta visible de una opción a partir de su clave e id. */
export function labelOf(key: SingleKey | MultiKey, id: string, m: Messages): string {
  return (
    groupsOf(m)
      .find((g) => g.key === key)
      ?.options.find((o) => o.id === id)?.label ?? ''
  )
}

function labelsOf(key: MultiKey, ids: string[], m: Messages): string[] {
  return ids.map((id) => labelOf(key, id, m)).filter(Boolean)
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)

function joinList(items: string[], and: string): string {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} ${and} ${items[items.length - 1]}`
}

/** Ids de los servicios. Coinciden con las tarjetas de `features` en content.tsx. */
export type ServiceId = 'web' | 'automatizaciones' | 'dia-a-dia' | 'ia'

export interface Recommendation {
  service: ServiceId
  /** Frase que explica el porqué según lo que la persona ha respondido. */
  why: string
}

type Reason = (a: DiagnosticAnswers, m: Messages) => string | undefined

const has = (list: string[], ...ids: string[]) => ids.some((id) => list.includes(id))

const reasons: Record<ServiceId, Reason[]> = {
  web: [
    (a, m) => (has(a.situacion, 'sin-web') ? m.diagnostic.reasons.webSinWeb : undefined),
    (a, m) =>
      has(a.situacion, 'web-mejorable') ? m.diagnostic.reasons.webMejorable : undefined,
    (a, m) => (has(a.situacion, 'web-mas') ? m.diagnostic.reasons.webCrecer : undefined),
    (a, m) =>
      has(a.objetivos, 'google') && has(a.objetivos, 'clientes')
        ? m.diagnostic.reasons.webGoogleClientes
        : undefined,
    (a, m) => (has(a.objetivos, 'google') ? m.diagnostic.reasons.webGoogle : undefined),
    (a, m) =>
      has(a.objetivos, 'clientes') ? m.diagnostic.reasons.webClientes : undefined,
  ],
  automatizaciones: [
    (a, m) => {
      if (a.tareas.length === 0) return undefined
      const r = m.diagnostic.reasons
      const hours = a.horas ? r.autoHoras(lower(labelOf('horas', a.horas, m))) : ''
      const list = joinList(
        labelsOf('tareas', a.tareas, m).map(lower),
        m.diagnostic.listAnd,
      )
      return r.autoTareas(list, hours)
    },
    (a, m) => (has(a.objetivos, 'tiempo') ? m.diagnostic.reasons.autoTiempo : undefined),
    (a, m) =>
      has(a.objetivos, 'reservas') ? m.diagnostic.reasons.autoReservas : undefined,
    (a, m) =>
      has(a.situacion, 'herramientas')
        ? m.diagnostic.reasons.autoHerramientas
        : undefined,
  ],
  'dia-a-dia': [
    (a, m) => (has(a.objetivos, 'datos') ? m.diagnostic.reasons.diaDatos : undefined),
    (a, m) => (has(a.objetivos, 'app') ? m.diagnostic.reasons.diaApp : undefined),
    (a, m) => {
      const ids = a.tareas.filter((t) => t === 'facturas' || t === 'seguimiento')
      if (ids.length === 0) return undefined
      const list = joinList(labelsOf('tareas', ids, m).map(lower), m.diagnostic.listAnd)
      return m.diagnostic.reasons.diaFacturas(list)
    },
  ],
  ia: [
    (a, m) => (has(a.objetivos, 'ia') ? m.diagnostic.reasons.iaQuiere : undefined),
    (a, m) => (has(a.tareas, 'mensajes') ? m.diagnostic.reasons.iaMensajes : undefined),
  ],
}

const order: ServiceId[] = ['web', 'automatizaciones', 'dia-a-dia', 'ia']

/** Servicios que encajan con las respuestas, siempre en el orden del catálogo. */
export function recommend(a: DiagnosticAnswers, m: Messages): Recommendation[] {
  const found = order.flatMap((service) => {
    const why = reasons[service].map((r) => r(a, m)).find(Boolean)
    return why ? [{ service, why }] : []
  })
  return found.length > 0
    ? found
    : [{ service: 'web', why: m.diagnostic.reasons.fallback }]
}

export interface SummaryRow {
  label: string
  value: string
}

/** Resumen legible de las respuestas, sin filas vacías. */
export function summarize(a: DiagnosticAnswers, m: Messages): SummaryRow[] {
  const l = m.diagnostic.summaryLabels
  const rows: SummaryRow[] = [
    { label: l.tipo, value: labelOf('tipo', a.tipo, m) },
    { label: l.sector, value: labelOf('sector', a.sector, m) },
    { label: l.situacion, value: labelsOf('situacion', a.situacion, m).join(', ') },
    { label: l.objetivos, value: labelsOf('objetivos', a.objetivos, m).join(', ') },
    { label: l.tareas, value: labelsOf('tareas', a.tareas, m).join(', ') },
    { label: l.horas, value: labelOf('horas', a.horas, m) },
    { label: l.plazo, value: labelOf('plazo', a.plazo, m) },
    { label: l.presupuesto, value: labelOf('presupuesto', a.presupuesto, m) },
    { label: l.nombre, value: a.nombre.trim() },
    { label: l.email, value: a.email.trim() },
    { label: l.negocio, value: a.negocio.trim() },
    { label: l.telefono, value: a.telefono.trim() },
    { label: l.notas, value: a.notas.trim() },
  ]
  return rows.filter((r) => r.value)
}
