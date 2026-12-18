import { describe, expect, it } from 'vitest'
import { TOTAL_STEPS } from '../../data/diagnostic'
import { es } from '../../i18n/es'
import { emptyAnswers, recommend, summarize, toggle, validateStep } from './diagnostic'
import type { DiagnosticAnswers, ServiceId } from './diagnostic'

const base: DiagnosticAnswers = {
  ...emptyAnswers,
  tipo: 'pyme',
  sector: 'comercio',
  presupuesto: 'no-se',
  plazo: 'explorando',
}

const services = (a: Partial<DiagnosticAnswers>): ServiceId[] =>
  recommend({ ...base, ...a }, es).map((r) => r.service)

describe('toggle', () => {
  it('marca y desmarca sin modificar la lista original', () => {
    const list = ['a']
    expect(toggle(list, 'b')).toEqual(['a', 'b'])
    expect(toggle(['a', 'b'], 'a')).toEqual(['b'])
    expect(list).toEqual(['a'])
  })
})

describe('validateStep', () => {
  it('el paso 1 exige tipo y sector', () => {
    expect(Object.keys(validateStep(0, emptyAnswers, es))).toEqual(['tipo', 'sector'])
    expect(validateStep(0, base, es)).toEqual({})
  })
  it('el paso 2 exige la situación', () => {
    expect(validateStep(1, emptyAnswers, es).situacion).toMatch(/al menos una/)
    expect(validateStep(1, { ...base, situacion: ['sin-web'] }, es)).toEqual({})
  })
  it('el paso 3 exige al menos un objetivo', () => {
    expect(validateStep(2, emptyAnswers, es).objetivos).toMatch(/al menos una/)
    expect(validateStep(2, { ...base, objetivos: ['ia'] }, es)).toEqual({})
  })
  it('el paso 4 es opcional', () => {
    expect(validateStep(3, emptyAnswers, es)).toEqual({})
  })
  it('el paso 5 exige plazo y presupuesto', () => {
    expect(Object.keys(validateStep(4, emptyAnswers, es))).toEqual([
      'plazo',
      'presupuesto',
    ])
    expect(validateStep(4, base, es)).toEqual({})
  })
  it('el paso 6 exige nombre, email válido y privacidad; el resto es opcional', () => {
    const last = TOTAL_STEPS - 1
    expect(Object.keys(validateStep(last, emptyAnswers, es))).toEqual([
      'nombre',
      'email',
      'privacidad',
    ])
    expect(
      validateStep(
        last,
        {
          ...base,
          nombre: 'Ana',
          email: 'ana@correo',
          privacidad: true,
        },
        es,
      ).email,
    ).toMatch(/formato/)
    expect(
      validateStep(
        last,
        {
          ...base,
          nombre: 'Ana',
          email: 'ana@correo.es',
          privacidad: true,
        },
        es,
      ),
    ).toEqual({})
  })
  it('no valida nada fuera de rango', () => {
    expect(validateStep(99, emptyAnswers, es)).toEqual({})
  })
})

describe('recommend', () => {
  it.each(['sin-web', 'web-mejorable', 'web-mas'])('situación %s → Páginas web', (s) => {
    expect(services({ situacion: [s] })).toEqual(['web'])
  })
  it.each(['google', 'clientes'])('objetivo %s → Páginas web', (o) => {
    expect(services({ objetivos: [o] })).toEqual(['web'])
  })
  it('cualquier tarea marcada → Automatizaciones', () => {
    expect(services({ tareas: ['redes'] })).toEqual(['automatizaciones'])
    expect(services({ tareas: ['citas'] })).toEqual(['automatizaciones'])
  })
  it.each(['tiempo', 'reservas'])('objetivo %s → Automatizaciones', (o) => {
    expect(services({ objetivos: [o] })).toEqual(['automatizaciones'])
  })
  it('la situación admite varias a la vez: web mejorable + herramientas sueltas', () => {
    expect(services({ situacion: ['web-mejorable', 'herramientas'] })).toEqual([
      'web',
      'automatizaciones',
    ])
  })
  it('situación herramientas → Automatizaciones', () => {
    expect(services({ situacion: ['herramientas'] })).toEqual(['automatizaciones'])
  })
  it.each(['datos', 'app'])('objetivo %s → Soluciones para el día a día', (o) => {
    expect(services({ objetivos: [o] })).toEqual(['dia-a-dia'])
  })
  it.each(['facturas', 'seguimiento'])('tarea %s → día a día y automatizaciones', (t) => {
    expect(services({ tareas: [t] })).toEqual(['automatizaciones', 'dia-a-dia'])
  })
  it('objetivo ia → Inteligencia artificial', () => {
    expect(services({ objetivos: ['ia'] })).toEqual(['ia'])
  })
  it('tarea mensajes → Automatizaciones e Inteligencia artificial', () => {
    expect(services({ tareas: ['mensajes'] })).toEqual(['automatizaciones', 'ia'])
  })
  it('pueden salir varias, siempre en el orden del catálogo', () => {
    expect(
      services({
        situacion: ['sin-web'],
        objetivos: ['ia', 'datos'],
        tareas: ['mensajes'],
      }),
    ).toEqual(['web', 'automatizaciones', 'dia-a-dia', 'ia'])
  })
  it('si no sale ninguna, recomienda Páginas web', () => {
    const result = recommend(base, es)
    expect(result.map((r) => r.service)).toEqual(['web'])
    expect(result[0]?.why).toBeTruthy()
  })
  it('cada recomendación lleva una frase que cita lo respondido', () => {
    const [auto] = recommend(
      {
        ...base,
        tareas: ['mensajes', 'copiar'],
        horas: 'mas-10',
      },
      es,
    )
    expect(auto?.why).toContain('responder emails y WhatsApp y pasar datos')
    expect(auto?.why).toContain('más de 10 h')
  })
  it('no menciona SEO, marketing ni tiendas en línea', () => {
    const all = [
      { situacion: ['sin-web'], objetivos: ['google', 'clientes', 'tiempo', 'reservas'] },
      { situacion: ['web-mejorable'], objetivos: ['datos', 'app', 'ia'] },
      {
        situacion: ['herramientas'],
        tareas: ['facturas', 'seguimiento', 'mensajes', 'redes'],
      },
      {},
    ].flatMap((a) => recommend({ ...base, ...a }, es).map((r) => r.why))
    const options = es.diagnostic.steps.flatMap((s) =>
      s.groups.flatMap((g) => g.options.map((o) => o.label)),
    )
    for (const text of [...all, ...options])
      expect(text).not.toMatch(/\bSEO\b|marketing|tienda|e-?commerce/i)
  })
})

describe('summarize', () => {
  it('usa las etiquetas legibles y omite lo vacío', () => {
    const rows = summarize(
      {
        ...base,
        situacion: ['sin-web'],
        objetivos: ['google', 'ia'],
        nombre: ' Ana ',
        email: 'ana@correo.es',
      },
      es,
    )
    const get = (label: string) => rows.find((r) => r.label === label)?.value
    expect(get('Tipo de negocio')).toBe('Pyme')
    expect(get('Quieres conseguir')).toBe(
      'Que me encuentren en Google, Usar IA en mi negocio',
    )
    expect(get('Presupuesto')).toBe('Aún no lo sé')
    expect(get('Nombre')).toBe('Ana')
    expect(get('Tareas que te roban tiempo')).toBeUndefined()
    expect(get('Teléfono')).toBeUndefined()
  })
})
