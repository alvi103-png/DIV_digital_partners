import { useReducedMotion } from 'motion/react'

export interface CarouselPhoto {
  src: string
  alt: string
  /** Medidas reales del archivo: el navegador reserva el hueco antes de cargarla. */
  width?: number
  height?: number
  /** Punto de la foto que queda centrado al recortarla (CSS object-position). */
  focus?: string
}

const SECONDS_PER_PHOTO = 7

function Photo({ src, alt, focus, width, height }: CarouselPhoto) {
  return (
    <figure className="glass m-0 h-72 w-56 shrink-0 overflow-hidden rounded-card md:h-96 md:w-72">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        draggable={false}
        style={{ objectPosition: focus }}
        className="size-full object-cover"
      />
    </figure>
  )
}

/** Carrusel infinito en movimiento continuo; se detiene al pasar el ratón o enfocar. */
export function PhotoCarousel({
  photos,
  label,
  paused = false,
}: {
  photos: CarouselPhoto[]
  label: string
  /** Pausa elegida con el botón; se suma a la pausa con ratón o foco. */
  paused?: boolean
}) {
  const reduced = useReducedMotion()

  if (reduced) {
    return (
      <ul
        // tabIndex: sin él, el teclado no puede desplazar la lista; role: Safari quita la semántica de lista con list-none.
        role="list"
        tabIndex={0}
        aria-label={label}
        className="mx-auto mt-14 flex max-w-5xl snap-x list-none gap-4 overflow-x-auto p-0 pb-4"
      >
        {photos.map((p) => (
          <li key={p.src} className="snap-center">
            <Photo {...p} />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div
      role="group"
      aria-roledescription="carrusel"
      aria-label={label}
      className="group mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <div
        className="flex w-max gap-4 pr-4 group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused]"
        style={{
          animation: `marquee ${photos.length * SECONDS_PER_PHOTO}s linear infinite`,
          animationPlayState: paused ? 'paused' : undefined,
        }}
      >
        {[0, 1].map((copy) =>
          photos.map((p) => (
            <div key={`${copy}-${p.src}`} aria-hidden={copy === 1 || undefined}>
              <Photo {...p} />
            </div>
          )),
        )}
      </div>
    </div>
  )
}
