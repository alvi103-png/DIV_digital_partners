import type { ReactNode } from 'react'

/* Iconos Lucide (licencia ISC), incluidos en la web para no cargar nada externo. */
const paths: Record<string, ReactNode> = {
  monitor: (
    <>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
  workflow: (
    <>
      <rect width="8" height="8" x="3" y="3" rx="2" />
      <path d="M7 11v4a2 2 0 0 0 2 2h4" />
      <rect width="8" height="8" x="13" y="13" rx="2" />
    </>
  ),
  pause: (
    <>
      <rect width="4" height="16" x="6" y="4" rx="1" />
      <rect width="4" height="16" x="14" y="4" rx="1" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  play: <polygon points="6 3 20 12 6 21 6 3" />,
  'arrow-up': <path d="m5 12 7-7 7 7M12 19V5" />,
  'arrow-up-right': <path d="M7 7h10v10M7 17 17 7" />,
}

export type IconName = keyof typeof paths

export function Icon({
  name,
  className = 'size-5',
}: {
  name: IconName
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name]}
    </svg>
  )
}

/** Marca de DIV: la flecha de puntos de la maqueta. */
export function BrandMark({ className = 'size-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 52"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      {[
        [6, 6],
        [17, 16],
        [28, 26],
        [39, 36],
        [50, 46],
        [61, 36],
        [72, 26],
        [83, 16],
        [94, 6],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="5" />
      ))}
    </svg>
  )
}
