import { m } from 'motion/react'
import type { FeatureData } from '../data/content'
import { CardDeck } from './deck/CardDeck'
import { BrandMark, Icon } from './Icon'
import { PhotoCarousel } from './PhotoCarousel'
import { PillLink } from './PillLink'
import { Reveal } from './Reveal'

const bandClass = { a: 'bg-band-a', b: 'bg-band-b' }

export function FeatureSection({
  id,
  title,
  text,
  cta,
  band,
  cards,
  deckLabel,
  photos,
}: FeatureData) {
  return (
    <section
      id={id}
      className={`scroll-mt-28 overflow-x-clip px-4 py-16 md:py-24 ${band ? bandClass[band] : ''}`}
    >
      <Reveal className="mx-auto flex max-w-5xl flex-col items-center gap-7 text-center">
        <h2 className="text-[clamp(3rem,9vw,6.5rem)] leading-[0.95] tracking-[-0.05em]">
          {title[0]}{' '}
          <m.span
            className="inline-block align-middle text-accent"
            whileInView={{ rotate: [0, -14, 12, -8, 4, 0] }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 0.8 }}
          >
            <BrandMark className="size-[0.55em]" />
          </m.span>{' '}
          {title[1]}
        </h2>
        {text && <p className="max-w-xl text-lg text-fg-2">{text}</p>}
        <PillLink href="#contacto" variant="secondary" className="group">
          {cta}
          <Icon
            name="arrow-up-right"
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5"
          />
        </PillLink>
      </Reveal>
      {photos && <PhotoCarousel photos={photos} label={`Fotos de ${title.join(' ')}`} />}
      {cards && deckLabel && <CardDeck cards={cards} label={deckLabel} />}
    </section>
  )
}
