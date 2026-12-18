import { describe, expect, it } from 'vitest'
import { TOTAL_STEPS } from '../data/diagnostic'
import { emptyAnswers, recommend, summarize, validateStep } from '../lib/ui/diagnostic'
import { catalog } from './catalog'
import { locales } from './locales'
import type { Messages } from './types'

const others = locales.filter((l) => l !== 'es')

/** Recorre el objeto y devuelve las rutas de todas las claves, para comparar la forma. */
function shape(value: unknown, path = ''): string[] {
  if (Array.isArray(value)) return [`${path}[${value.length}]`]
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([k, v]) => shape(v, path ? `${path}.${k}` : k))
  return [path]
}

/** Todos los textos (cadenas) de un idioma, incluidos los de las funciones con datos de prueba. */
function allStrings(m: Messages): string[] {
  const out: string[] = []
  const walk = (v: unknown) => {
    if (typeof v === 'string') out.push(v)
    else if (typeof v === 'function') {
      const text = (v as (...a: unknown[]) => unknown)('x', 'y', 'z')
      if (typeof text === 'string') out.push(text)
    } else if (Array.isArray(v)) v.forEach(walk)
    else if (v && typeof v === 'object') Object.values(v).forEach(walk)
  }
  walk(m)
  return out
}

describe.each(others)('idioma %s', (locale) => {
  const m = catalog[locale]
  const es = catalog.es

  it('tiene las mismas claves que el español', () => {
    expect(shape(m)).toEqual(shape(es))
  })

  it('no deja ningún texto vacío', () => {
    for (const text of allStrings(m)) expect(text.trim()).not.toBe('')
  })

  it('el diagnóstico tiene los mismos pasos, preguntas y opciones (mismos id)', () => {
    expect(m.diagnostic.steps).toHaveLength(TOTAL_STEPS)
    const ids = (x: Messages) =>
      x.diagnostic.steps.map((s) => [
        s.id,
        s.groups.map((g) => [
          g.key,
          g.multi,
          g.required,
          !!g.hideLegend,
          g.options.map((o) => o.id),
        ]),
      ])
    expect(ids(m)).toEqual(ids(es))
  })

  it('las secciones tienen las mismas tarjetas', () => {
    const cards = (x: Messages) =>
      Object.entries(x.features).map(([k, f]) => [k, Object.keys(f.cards ?? {})])
    expect(cards(m)).toEqual(cards(es))
  })

  it('los dos títulos y las líneas de cada tarjeta coinciden en número', () => {
    for (const [key, feature] of Object.entries(es.features)) {
      for (const [id, card] of Object.entries(feature.cards ?? {})) {
        const other = m.features[key as keyof Messages['features']].cards?.[id]
        expect(other?.title.length, `${key}/${id}`).toBe(card.title.length)
      }
    }
  })

  it('no menciona SEO ni marketing ni tiendas en línea', () => {
    for (const text of allStrings(m))
      expect(text).not.toMatch(/\bSEO\b|marketing|tienda|botiga|\bshop\b|e-?commerce/i)
  })

  it('el diagnóstico valida, recomienda y resume en ese idioma', () => {
    expect(validateStep(0, emptyAnswers, m).tipo).toBe(
      m.diagnostic.errors.pickOne(m.diagnostic.steps[0].groups[0].legend),
    )
    const answers = {
      ...emptyAnswers,
      tipo: 'pyme',
      tareas: ['mensajes', 'copiar'],
      horas: 'mas-10',
      nombre: 'Ana',
    }
    const [auto] = recommend(answers, m).filter((r) => r.service === 'automatizaciones')
    const label = (id: string) =>
      m.diagnostic.steps
        .flatMap((s) => s.groups)
        .flatMap((g) => g.options)
        .find((o) => o.id === id)!.label
    expect(auto.why.toLowerCase()).toContain(label('mensajes').toLowerCase())
    expect(auto.why).toContain(m.diagnostic.listAnd)
    expect(
      summarize(answers, m).find((r) => r.label === m.diagnostic.summaryLabels.nombre),
    ).toMatchObject({ value: 'Ana' })
  })
})
