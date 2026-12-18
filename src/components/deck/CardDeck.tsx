import { useId } from 'react'
import type { DeckCard } from '../../data/content'
import { useDeck } from '../../hooks/useDeck'
import { CARD_ASPECT, depthOf } from '../../lib/ui/deck'
import { DeckCardView } from './DeckCardView'
import { DeckDots } from './DeckDots'

/** Mazo de tarjetas apiladas: arrastre, teclado, puntos y despliegue en fila al hacer scroll. */
export function CardDeck({ cards, label }: { cards: DeckCard[]; label: string }) {
  const count = cards.length
  const deck = useDeck(count)
  const hintId = useId()
  const { layout, row, spread } = deck

  return (
    <div className="mt-14">
      <div
        ref={deck.ref}
        role="group"
        aria-roledescription="carrusel"
        aria-describedby={hintId}
        aria-label={label}
        tabIndex={0}
        onKeyDown={deck.onKeyDown}
        className="page-width relative w-full rounded-card px-4 pb-6 focus-visible:outline-offset-8"
        style={{ height: layout.cardWidth / CARD_ASPECT + 24 }}
      >
        {cards.map((card, i) => (
          <DeckCardView
            key={card.id}
            card={card}
            index={i}
            total={count}
            depth={depthOf(i, deck.front, count)}
            cardWidth={layout.cardWidth}
            peek={layout.peek}
            row={spread && row ? { x: row.xs[i], width: row.cardWidth } : null}
            flight={deck.flight}
            inView={deck.inView}
            dealt={deck.dealt}
            reduced={deck.reduced}
            onFlown={deck.landed}
            onThrow={deck.throwCard}
          />
        ))}
        <p id={hintId} className="sr-only">
          Usa las flechas izquierda y derecha para cambiar de tarjeta.
        </p>
        <p className="sr-only" aria-live="polite">
          {`Tarjeta ${deck.front + 1} de ${count}: ${cards[deck.front].title.join(' ')}`}
        </p>
      </div>
      <DeckDots
        ids={cards.map((c) => c.id)}
        active={deck.front}
        hidden={spread}
        onSelect={deck.goTo}
      />
    </div>
  )
}
