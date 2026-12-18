import { ca } from './ca'
import { en } from './en'
import { es } from './es'
import type { Locale } from './locales'
import type { Messages } from './types'

/** Los textos de cada idioma. Al añadir un idioma, regístralo aquí. */
export const catalog: Record<Locale, Messages> = { es, en, ca }
