import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const css = readFileSync(
  new URL('../../styles/tokens.css', import.meta.url),
  'utf8',
).replace(/\/\*[\s\S]*?\*\//g, '')

type Tokens = Record<string, string>

/** Lee las variables de todos los bloques cuyo selector sea exactamente `selector`. */
function readBlocks(selector: string): Tokens {
  const out: Tokens = {}
  const re = /([^{}]+)\{([^{}]*)\}/g
  for (const [, sel, body] of css.matchAll(re)) {
    if (sel.trim() !== selector) continue
    for (const [, name, value] of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      out[name] = value.trim()
    }
  }
  return out
}

const dark = readBlocks(':root')

function toRgb(value: string): [number, number, number] {
  const hex = /^#([0-9a-f]{6})$/i.exec(value)
  if (hex) {
    const n = parseInt(hex[1], 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  }
  const rgb = /^rgb\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*\)$/i.exec(value)
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])]
  throw new Error(`Color no válido (usa #rrggbb o rgb()): ${value}`)
}

function luminance([r, g, b]: [number, number, number]): number {
  const c = [r, g, b].map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}

function contrast(a: string, b: string): number {
  const [l1, l2] = [luminance(toRgb(a)), luminance(toRgb(b))].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

/** Pares texto/fondo que existen en la web, con el mínimo exigido. */
const themePairs: [string, string, number][] = [
  ['--text', '--bg', 4.5],
  ['--text-secondary', '--bg', 4.5],
  ['--accent', '--bg', 4.5],
  ['--info', '--bg', 4.5],
  ['--text', '--surface-solid', 4.5],
  ['--text-secondary', '--surface-solid', 4.5],
  ['--on-accent', '--accent-from', 4.5],
  ['--on-accent', '--accent-to', 4.5],
  ['--on-brand', '--brand-from', 4.5],
  ['--on-brand', '--brand-to', 4.5],
  ['--text', '--band-a', 4.5],
  ['--text-secondary', '--band-a', 4.5],
  ['--accent', '--band-a', 4.5],
  ['--text', '--band-b', 4.5],
  ['--text-secondary', '--band-b', 4.5],
  ['--accent', '--band-b', 4.5],
  // Componentes de interfaz: bordes de campos y opciones (WCAG 1.4.11, 3:1)
  ['--control-border', '--bg', 3],
  ['--control-border', '--surface-solid', 3],
  ['--control-border', '--band-a', 3],
  ['--control-border', '--band-b', 3],
]

const cardPairs: [string, string, number][] = ['plum', 'sun', 'coral', 'lilac'].map(
  (t) => [`--card-${t}-fg`, `--card-${t}-bg`, 4.5],
)

describe('contraste WCAG AA', () => {
  const tokens = dark
  it.each([...themePairs, ...cardPairs])('%s sobre %s ≥ %s', (fg, bg, min) => {
    expect(tokens[fg], `falta ${fg}`).toBeDefined()
    expect(tokens[bg], `falta ${bg}`).toBeDefined()
    expect(contrast(tokens[fg], tokens[bg])).toBeGreaterThanOrEqual(min)
  })
})

describe('tokens obligatorios', () => {
  const required = [
    '--bg',
    '--text',
    '--text-secondary',
    '--accent',
    '--accent-from',
    '--accent-to',
    '--on-accent',
    '--brand-from',
    '--brand-to',
    '--tone-a',
    '--tone-b',
    '--tone-c',
    '--info',
    '--surface',
    '--surface-solid',
    '--line',
    '--control',
    '--control-border',
    '--hover',
    '--glass-border',
    '--glass-edge',
    '--glass-sheen',
    '--glass-shadow',
    '--glass-glow',
    '--glass-rim-high',
    '--glass-rim-low',
    '--glass-gloss',
    '--blob-1',
    '--blob-2',
    '--blob-3',
    '--blob-opacity',
    '--radius-card',
    '--radius-control',
    '--spacing-touch',
  ]
  it.each(required)('%s existe', (name) => {
    expect(dark[name]).toBeDefined()
  })
})
