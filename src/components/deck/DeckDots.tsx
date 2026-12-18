interface Props {
  ids: string[]
  active: number
  hidden: boolean
  onSelect: (index: number) => void
}

/** Puntos de navegación: el activo es ancho y de color acento. Cada botón mide 44 px. */
export function DeckDots({ ids, active, hidden, onSelect }: Props) {
  return (
    <div
      className={`mt-4 flex items-center justify-center transition-opacity ${hidden ? 'invisible opacity-0' : ''}`}
    >
      {ids.map((id, i) => (
        <button
          key={id}
          type="button"
          tabIndex={hidden ? -1 : 0}
          aria-label={`Ir a la tarjeta ${i + 1} de ${ids.length}`}
          aria-current={i === active ? 'true' : undefined}
          onClick={() => onSelect(i)}
          className="group grid h-touch min-w-touch cursor-pointer place-items-center"
        >
          <span
            className={`block h-2.5 rounded-full transition-all duration-300 ${
              i === active ? 'w-8 bg-accent' : 'w-2.5 bg-control-border group-hover:bg-fg'
            }`}
          />
        </button>
      ))}
    </div>
  )
}
