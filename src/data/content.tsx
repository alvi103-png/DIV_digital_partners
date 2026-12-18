/*
 * Estructura de la web: qué secciones hay, en qué orden, con qué color, foto o
 * ilustración. Los textos NO están aquí: están en src/i18n/<idioma>.ts. Para
 * cambiar un texto, edítalo en los tres idiomas; para añadir una tarjeta o una
 * sección, añádela aquí y su texto en los tres idiomas (TypeScript avisa si
 * falta alguno). Las ilustraciones están en components/illustrations.tsx.
 */
import type { ComponentType } from 'react'
import vivianaImg from '../assets/fotos/web/viviana_linkedin.jpg'
import damarisImg from '../assets/fotos/web/damaris_linkedin.jpg'
import juntasImg from '../assets/fotos/web/juntas_hackbarna.jpg'
import buildingImg from '../assets/fotos/web/building_together.jpg'
import hackmeridianImg from '../assets/fotos/web/hackmeridian.jpg'
import type { CarouselPhoto } from '../components/PhotoCarousel'
import {
  AssistantIllustration,
  AutomationIllustration,
  BuildIllustration,
  EverydayIllustration,
  GrowIllustration,
  ListenIllustration,
  ProposeIllustration,
  WebIllustration,
} from '../components/illustrations'
import type { Messages } from '../i18n/types'

export type Tone = 'plum' | 'sun' | 'coral' | 'lilac'

export interface DeckCard {
  id: string
  /** Una o dos líneas. */
  title: string[]
  text?: string
  tone: Tone
  /** Ilustración. Si falta, se muestra un hueco con el logo. */
  media?: ComponentType
}

export interface FeatureData {
  id: string
  title: [string, string]
  /** Una frase por línea y el símbolo de marca debajo, centrado. */
  stacked?: boolean
  /** Los dos nombres del título intercambian su lugar cada pocos segundos. */
  swapNames?: boolean
  text?: string
  cta: string
  /** Franja de color de fondo de la sección. */
  band?: 'a' | 'b'
  /** Sin tarjetas, la sección no muestra el mazo. */
  deckLabel?: string
  cards?: DeckCard[]
  /** Carrusel de fotos que se muestra bajo el título. */
  photos?: CarouselPhoto[]
}

export interface NavLink {
  id: keyof Messages['nav']
  href: string
}

/** Enlaces de la barra y del pie. El texto de cada uno está en `m.nav`. */
export const navLinks: NavLink[] = [
  { id: 'servicios', href: '#servicios' },
  { id: 'proceso', href: '#proceso' },
  { id: 'nosotras', href: '#nosotras' },
  { id: 'contacto', href: '#contacto' },
]

/** Fotos del equipo. El texto alternativo de cada una está en `m.teamPhotoAlts`, en el mismo orden. */
const teamPhotos: Omit<CarouselPhoto, 'alt'>[] = [
  { src: vivianaImg, width: 1000, height: 871, focus: '50% 30%' },
  { src: juntasImg, width: 750, height: 1000, focus: '50% 30%' },
  { src: damarisImg, width: 1000, height: 372, focus: '47% 30%' },
  { src: buildingImg, width: 1000, height: 750, focus: '50% 30%' },
  { src: hackmeridianImg, width: 762, height: 1000, focus: '50% 55%' },
]

interface CardStructure {
  id: string
  tone: Tone
  media: ComponentType
}

const serviceCards: CardStructure[] = [
  { id: 'web', tone: 'plum', media: WebIllustration },
  { id: 'automatizaciones', tone: 'sun', media: AutomationIllustration },
  { id: 'dia-a-dia', tone: 'coral', media: EverydayIllustration },
  { id: 'ia', tone: 'lilac', media: AssistantIllustration },
]

const processCards: CardStructure[] = [
  { id: 'escuchamos', tone: 'sun', media: ListenIllustration },
  { id: 'proponemos', tone: 'plum', media: ProposeIllustration },
  { id: 'construimos', tone: 'lilac', media: BuildIllustration },
  { id: 'crecemos', tone: 'coral', media: GrowIllustration },
]

function buildCards(
  structure: CardStructure[],
  texts: NonNullable<Messages['features']['servicios']['cards']>,
): DeckCard[] {
  return structure.map(({ id, tone, media }) => ({
    id,
    tone,
    media,
    title: texts[id].title,
    text: texts[id].text,
  }))
}

/** Las tres secciones con título, ya con los textos del idioma. */
export function buildFeatures(m: Messages): FeatureData[] {
  const { servicios, proceso, nosotras } = m.features
  const cta = m.ui.contactCta
  return [
    {
      id: 'servicios',
      title: servicios.title,
      stacked: true,
      text: servicios.text,
      cta,
      deckLabel: servicios.deckLabel,
      cards: buildCards(serviceCards, servicios.cards!),
    },
    {
      id: 'proceso',
      title: proceso.title,
      stacked: true,
      band: 'a',
      cta,
      deckLabel: proceso.deckLabel,
      cards: buildCards(processCards, proceso.cards!),
    },
    {
      id: 'nosotras',
      title: nosotras.title,
      swapNames: true,
      band: 'b',
      text: nosotras.text,
      cta,
      photos: teamPhotos.map((photo, i) => ({ ...photo, alt: m.teamPhotoAlts[i] })),
    },
  ]
}

/** Identificadores de las secciones que llevan anclas (no se traducen: son parte de la dirección). */
export const sectionIds = { diagnostic: 'diagnostico', contact: 'contacto' } as const
