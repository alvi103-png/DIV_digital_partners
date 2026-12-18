import { m, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import type { FeatureData } from '../data/content'
import { CardDeck } from './deck/CardDeck'
import { FlipWord } from './FlipWord'
import { BrandMark, Icon } from './Icon'
import { PhotoCarousel } from './PhotoCarousel'
import { PillButton, PillLink } from './PillLink'
import { Reveal } from './Reveal'
import { useMotionPaused } from '../hooks/useMotionPaused'
import { useI18n } from '../i18n/useI18n'

const bandClass = { a: 'bg-band-a', b: 'bg-band-b' }

export function FeatureSection({
  id,
  title,
  stacked,
  swapNames,
  text,
  cta,
  band,
  cards,
  deckLabel,
  photos,
}: FeatureData) {
  const { m: msg } = useI18n()
  const mark = (
    <m.span
      className="inline-block align-middle text-accent"
      whileInView={{ rotate: [0, -14, 12, -8, 4, 0] }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 0.8 }}
    >
      <BrandMark className="size-[0.55em]" />
    </m.span>
  )
  const reduced = useReducedMotion()
  const [paused, togglePaused] = useMotionPaused()
  const [flipped, setFlipped] = useState(false)
  useEffect(() => {
    if (!swapNames || reduced || paused) return
    const timer = setInterval(() => setFlipped((value) => !value), 4000)
    return () => clearInterval(timer)
  }, [swapNames, reduced, paused])
  const side = flipped ? 1 : 0

  return (
    <section
      id={id}
      className={`scroll-mt-28 overflow-x-clip px-4 py-12 md:py-16 ${band ? bandClass[band] : ''}`}
    >
      <Reveal className="mx-auto flex max-w-6xl flex-col items-center gap-7 text-center">
        <h2
          className={`${stacked ? 'text-[clamp(2.25rem,6vw,5rem)]' : 'text-[clamp(3rem,9vw,6.5rem)]'} leading-[0.95] tracking-[-0.05em]`}
        >
          {stacked ? (
            <>
              <span className="block text-balance">{title[0]}</span>{' '}
              <span className="block">{title[1]}</span>
              <span className="mt-[0.2em] block">{mark}</span>
            </>
          ) : (
            <>
              {swapNames ? (
                <>
                  <span className="sr-only">{title.join(' ')}</span>
                  <FlipWord
                    words={[title[0], title[1]]}
                    index={side}
                    align="right"
                  />{' '}
                  {mark}{' '}
                  <FlipWord words={[title[1], title[0]]} index={side} delay={0.12} />
                </>
              ) : (
                <>
                  {title[0]} {mark} {title[1]}
                </>
              )}
            </>
          )}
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
      {photos && (
        <PhotoCarousel
          photos={photos}
          label={msg.ui.photosOf(title.join(' '))}
          paused={paused}
        />
      )}
      {(photos || swapNames) && !reduced && (
        <div className="mt-6 flex justify-center">
          <PillButton variant="secondary" onClick={togglePaused} className="text-sm">
            <Icon name={paused ? 'play' : 'pause'} className="size-4" />
            {paused ? msg.ui.resumeMotion : msg.ui.pauseMotion}
          </PillButton>
        </div>
      )}
      {cards && deckLabel && <CardDeck cards={cards} label={deckLabel} />}
    </section>
  )
}
