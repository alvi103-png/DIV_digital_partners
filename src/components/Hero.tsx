import { hero } from '../data/content'
import { useParallax } from '../hooks/useParallax'
import { Bolt } from './Bolt'
import { FloatingObject } from './FloatingObject'
import { BrandMark, Icon } from './Icon'
import { PillLink } from './PillLink'

type Chip = (typeof hero.chips)[number]

function HeroChip({ icon, title, detail }: Chip) {
  return (
    <div className="glass flex w-56 items-center gap-3 rounded-3xl bg-brand-to/60 p-4 text-left text-on-brand">
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-on-brand/15">
        <Icon name={icon} className="size-6" />
      </span>
      <span className="grid text-[15px] leading-snug">
        <b className="font-medium">{title}</b>
        <span className="text-[13px] opacity-85">{detail}</span>
      </span>
    </div>
  )
}

export function Hero() {
  const mouse = useParallax()
  const shared = { mouseX: mouse.x, mouseY: mouse.y }

  return (
    <section id="inicio" className="px-3 pt-24 md:pt-28">
      <div
        onPointerMove={mouse.onPointerMove}
        onPointerLeave={mouse.onPointerLeave}
        className="glass page-width relative flex min-h-[32rem] flex-col items-center justify-center overflow-hidden rounded-card bg-linear-to-br from-brand-from/85 to-brand-to/85 px-6 py-20 text-center text-on-brand md:min-h-[38rem]"
      >
        <h1 className="max-w-3xl text-[clamp(2.5rem,7vw,5rem)] leading-[1.02] tracking-[-0.04em] text-balance">
          {hero.title[0]} <span className="text-accent-from">{hero.title[1]}</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg opacity-90">{hero.text}</p>
        <PillLink href={hero.cta.href} size="lg" className="mt-10">
          {hero.cta.label}
        </PillLink>
        <p className="mt-5 text-[15px] opacity-80">{hero.note}</p>

        <Bolt />

        <div aria-hidden="true" className="hidden lg:block">
          <FloatingObject
            depth={26}
            delay={0}
            className="top-10 right-8 rotate-[6deg]"
            {...shared}
          >
            <HeroChip {...hero.chips[0]} />
          </FloatingObject>
          <FloatingObject
            depth={18}
            delay={1.2}
            className="bottom-10 left-24 -rotate-[5deg]"
            {...shared}
          >
            <HeroChip {...hero.chips[1]} />
          </FloatingObject>
          <FloatingObject
            depth={36}
            delay={2.4}
            className="right-16 bottom-14"
            {...shared}
          >
            <div className="glass grid size-20 place-items-center rounded-full bg-linear-to-br from-accent-from to-accent-to text-on-accent">
              <BrandMark className="w-10" />
            </div>
          </FloatingObject>
        </div>
      </div>
    </section>
  )
}
