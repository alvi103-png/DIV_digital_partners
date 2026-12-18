import { describe, expect, it } from 'vitest'
import { localeFromPath, localeInfo, locales } from './locales'

describe('localeFromPath', () => {
  it('reconoce cada idioma por su carpeta', () => {
    expect(localeFromPath('/')).toBe('es')
    expect(localeFromPath('/en/')).toBe('en')
    expect(localeFromPath('/en')).toBe('en')
    expect(localeFromPath('/ca/')).toBe('ca')
  })
  it('usa español si la dirección no es de ningún idioma', () => {
    expect(localeFromPath('/fr/')).toBe('es')
    expect(localeFromPath('/es/')).toBe('es')
    expect(localeFromPath('/index.html')).toBe('es')
  })
  it('cada idioma tiene una dirección distinta', () => {
    const paths = locales.map((l) => localeInfo[l].path)
    expect(new Set(paths).size).toBe(locales.length)
  })
})
