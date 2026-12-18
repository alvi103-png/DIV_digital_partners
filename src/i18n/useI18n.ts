import { createContext, useContext } from 'react'
import type { Locale } from './locales'
import type { Messages } from './types'

export interface I18n {
  locale: Locale
  m: Messages
}

export const I18nContext = createContext<I18n | null>(null)

export function useI18n(): I18n {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useI18n debe usarse dentro de <I18nProvider>')
  return value
}
