import { animate, m, useMotionValue } from 'motion/react'
import { useEffect, useRef } from 'react'
import type { DeckCard, Tone } from '../../data/content'
import { STAGGER } from '../../hooks/useDeck'
import { useI18n } from '../../i18n/useI18n'
import type { Flight } from '../../hooks/useDeck'
import { CARD_ASPECT, THROW_OFFSET, throwDirection } from '../../lib/ui/deck'
import { BrandMark } from '../Icon'

const SPRING = { type: 'spring', stiffness: 300, damping: 30 } as const
const FLY = { duration: 0.25, ease: 'easeIn' } as const
const SHADOW = '0 14px 32px -14px rgb(0 0 0 / 0.4)'
const SHADOW_HOVER = '0 30px 54px -16px rgb(0 0 0 / 0.55)'

const toneClass: Record<Tone, string> = {
  plum: 'tone-plum',
  sun: 'tone-sun',
  coral: 'tone-coral',
  lilac: 'tone-lilac',
}

interface Props {
  card: DeckCard
  index: number
  total: number
  /** 0 es la carta de delante. */
  depth: number
  cardWidth: number
  peek: number
  /** Posición y escala cuando el mazo está desplegado en fila; null si está apilado. */
  row: { x: number; width: number } | null
  flight: Flight | null
  inView: boolean
  dealt: boolean
  reduced: boolean
  onFlown: () => void
  onThrow: (index: number, dir: 1 | -1) => void
}

export function DeckCardView({
  card,
  index,
  total,
  depth,
  cardWidth,
  peek,
  row,
  flight,
  inView,
  dealt,
  reduced,
  onFlown,
  onThrow,
}: Props) {
  const { m: msg } = useI18n()
  const spread = row !== null
  const isFront = depth === 0
  const flying = flight?.index === index
  const interactive = isFront && !spread && !flying
  const startX = ((total - 1) * peek) / 2
  const x = useMotionValue(startX)

  const targetX = row
    ? row.x
    : flying
      ? flight.dir * cardWidth * THROW_OFFSET
      : depth * peek
  const scale = row ? 1 : 1 - depth * 0.05
  // Ancho real de la carta: en la fila cambia de tamaño en vez de escalarse, para que el texto se lea.
  const width = row ? row.width : cardWidth
  const height = width / CARD_ASPECT
  const centerY = row ? (cardWidth / CARD_ASPECT - height) / 2 : 0
  const brightness = row ? 1 : 1 - depth * 0.1
  const delay = dealt ? 0 : index * STAGGER

  // La posición X se anima a mano para poder soltar la carta del arrastre sin conflictos.
  const onFlownRef = useRef(onFlown)
  useEffect(() => {
    onFlownRef.current = onFlown
  })
  useEffect(() => {
    if (!inView) {
      x.set(startX)
      return
    }
    if (reduced) {
      x.set(targetX)
      if (flying) onFlownRef.current()
      return
    }
    const controls = animate(x, targetX, {
      ...(flying ? FLY : SPRING),
      delay: flying ? 0 : delay,
      onComplete: () => {
        if (flying) onFlownRef.current()
      },
    })
    return () => controls.stop()
  }, [x, inView, reduced, targetX, flying, delay, startX])

  const Media = card.media

  return (
    <m.div
      role="group"
      aria-roledescription={msg.ui.cardRole}
      aria-label={msg.ui.cardLabel(index + 1, total, card.title.join(' '))}
      aria-hidden={isFront || spread ? undefined : true}
      initial={{ opacity: 0, scale: 0.8, filter: 'brightness(1)', boxShadow: SHADOW }}
      animate={
        inView
          ? {
              opacity: 1,
              scale,
              rotate: flying ? flight.dir * 10 : 0,
              y: centerY,
              width,
              height,
              filter: `brightness(${brightness})`,
              boxShadow: SHADOW,
            }
          : undefined
      }
      transition={flying ? FLY : { ...SPRING, delay }}
      whileHover={interactive ? { y: -4, boxShadow: SHADOW_HOVER } : undefined}
      drag={interactive ? 'x' : false}
      dragMomentum={false}
      dragElastic={0.6}
      onDragEnd={(_, info) => {
        const dir = throwDirection(info.offset.x, info.velocity.x)
        if (dir) onThrow(index, dir)
        else animate(x, 0, SPRING)
      }}
      style={{
        x,
        originX: 1,
        originY: 0.5,
        zIndex: 10 - depth,
        left: `calc(50% - ${(cardWidth + (total - 1) * peek) / 2}px)`,
        width: cardWidth,
        height: cardWidth / CARD_ASPECT,
      }}
      className={`${toneClass[card.tone]} absolute top-0 flex touch-pan-y flex-col rounded-3xl bg-card-bg text-card-fg select-none ${width < 360 ? 'p-5' : 'p-6 sm:p-8'} ${
        interactive ? 'cursor-ew-resize' : ''
      } ${isFront && !spread ? '' : 'pointer-events-none'}`}
    >
      <h3
        className={`${width < 360 ? 'text-2xl' : 'text-3xl'} leading-[1.05] tracking-[-0.03em]`}
      >
        {card.title.map((line) => (
          <span key={line} className="block">
            {line}{' '}
          </span>
        ))}
      </h3>
      {card.text && (
        <p className="mt-3 text-[15px] leading-snug opacity-90">{card.text}</p>
      )}
      <div className="mt-4 grid min-h-0 flex-1 place-items-center overflow-hidden rounded-card bg-card-fg/10 p-3">
        {Media ? (
          <Media />
        ) : (
          <div className="grid size-full place-items-center rounded-card border-2 border-dashed border-card-fg/40">
            <BrandMark className="w-16 opacity-60" />
          </div>
        )}
      </div>
    </m.div>
  )
}
