/*
 * Forma de las preguntas del diagnóstico digital. Los textos de cada pregunta y
 * opción están en src/i18n/<idioma>.ts (los tres idiomas deben tener los mismos
 * `id`). Los `id` de las opciones los usan las reglas de recomendación
 * (src/lib/ui/diagnostic.ts): si cambias uno, cámbialo en los tres idiomas.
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

/** Número de pasos del diagnóstico (el último es el de los datos de contacto). */
export const TOTAL_STEPS = 6
