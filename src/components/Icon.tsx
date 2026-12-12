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
  'arrow-up': <path d="m5 12 7-7 7 7M12 19V5" />,
  'arrow-up-right': <path d="M7 7h10v10M7 17 17 7" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </>
  ),
  moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
  zap: (
    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
  ),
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
