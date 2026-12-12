import type { ReactNode } from 'react'

/*
 * Ilustraciones de las tarjetas. Todas usan el mismo lienzo (300 × 320) y los
 * colores de la tarjeta (fill-card-fg, fill-card-bg, fill-card-accent…), así
 * siguen la variante de color de cada tarjeta y escalan sin pixelarse.
 */

function Scene({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 300 320"
      role="img"
      aria-label={label}
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {children}
    </svg>
  )
}

/** Tres ventanas de navegador apiladas. */
export function WebIllustration() {
  const win = (x: number, y: number, accent: boolean) => (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="176"
        height="128"
        rx="14"
        className={accent ? 'fill-card-accent' : 'fill-card-fg'}
        opacity={accent ? 1 : 0.9}
      />
      <circle cx="18" cy="18" r="4.5" className="fill-card-bg" />
      <circle cx="33" cy="18" r="4.5" className="fill-card-bg" opacity=".7" />
      <rect x="18" y="46" width="96" height="12" rx="6" className="fill-card-bg" />
      <rect
        x="18"
        y="68"
        width="138"
        height="8"
        rx="4"
        className="fill-card-bg"
        opacity=".6"
      />
      <rect
        x="18"
        y="86"
        width="110"
        height="8"
        rx="4"
        className="fill-card-bg"
        opacity=".6"
      />
    </g>
  )
  return (
    <Scene label="Tres ventanas de navegador apiladas, que representan páginas web">
      {win(22, 42, false)}
      {win(70, 96, false)}
      {win(102, 162, true)}
    </Scene>
  )
}

/** Formulario → lista de clientes → mensaje de WhatsApp. */
export function AutomationIllustration() {
  return (
    <Scene label="Un formulario que se guarda en una lista de clientes y genera un mensaje de respuesta">
      <rect x="28" y="30" width="96" height="74" rx="12" className="fill-card-fg" />
      <rect x="42" y="46" width="52" height="8" rx="4" className="fill-card-bg" />
      <rect
        x="42"
        y="64"
        width="68"
        height="8"
        rx="4"
        className="fill-card-bg"
        opacity=".6"
      />
      <rect x="42" y="82" width="36" height="10" rx="5" className="fill-card-accent" />

      <path
        d="M76 110 V150 Q76 162 88 162 H150"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="2 12"
        className="stroke-card-fg"
      />

      <g transform="translate(150 126)">
        <rect width="122" height="74" rx="12" className="fill-card-fg" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(14 ${14 + i * 20})`}>
            <circle
              cx="6"
              cy="6"
              r="6"
              className={i === 0 ? 'fill-card-accent' : 'fill-card-bg'}
              opacity={i === 0 ? 1 : 0.7}
            />
            <rect
              x="22"
              y="1"
              width={70 - i * 12}
              height="10"
              rx="5"
              className="fill-card-bg"
              opacity=".8"
            />
          </g>
        ))}
      </g>

      <path
        d="M210 208 V240 Q210 252 198 252 H150"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="2 12"
        className="stroke-card-fg"
      />

      <g transform="translate(40 232)">
        <path
          d="M0 14 Q0 0 14 0 H92 Q106 0 106 14 V40 Q106 54 92 54 H30 L12 70 V54 Q0 54 0 40 Z"
          className="fill-card-accent"
        />
        <circle cx="28" cy="27" r="5" className="fill-card-fg animate-pulse" />
        <circle
          cx="53"
          cy="27"
          r="5"
          className="fill-card-fg animate-pulse [animation-delay:200ms]"
        />
        <circle
          cx="78"
          cy="27"
          r="5"
          className="fill-card-fg animate-pulse [animation-delay:400ms]"
        />
      </g>
    </Scene>
  )
}

/** Lista de tareas del día con estados. */
export function EverydayIllustration() {
  const rows = [
    { done: true, w: 118 },
    { done: true, w: 92 },
    { done: false, w: 130 },
    { done: false, w: 104 },
  ]
  return (
    <Scene label="Una lista de tareas del día, con algunas ya hechas">
      <rect x="34" y="34" width="232" height="252" rx="20" className="fill-card-fg" />
      <rect x="58" y="58" width="84" height="14" rx="7" className="fill-card-accent" />
      {rows.map((r, i) => (
        <g key={i} transform={`translate(58 ${96 + i * 46})`}>
          <circle
            cx="14"
            cy="14"
            r="14"
            className={r.done ? 'fill-card-accent' : 'fill-card-bg'}
            opacity={r.done ? 1 : 0.35}
          />
          {r.done && (
            <path
              d="M8 14.5 L12.5 19 L21 10"
              fill="none"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-card-bg"
            />
          )}
          <rect
            x="40"
            y="6"
            width={r.w}
            height="10"
            rx="5"
            className="fill-card-bg"
            opacity={r.done ? 0.9 : 0.55}
          />
          <rect
            x="40"
            y="22"
            width={r.w - 40}
            height="6"
            rx="3"
            className="fill-card-bg"
            opacity=".35"
          />
        </g>
      ))}
    </Scene>
  )
}

/** Conversación entre una persona y el asistente. */
export function AssistantIllustration() {
  return (
    <Scene label="Una conversación en la que un asistente responde a una pregunta de un cliente">
      <g transform="translate(120 36)">
        <path
          d="M0 18 Q0 0 18 0 H140 Q158 0 158 18 V44 Q158 62 140 62 H132 L146 82 L112 62 H18 Q0 62 0 44 Z"
          className="fill-card-fg"
          opacity=".92"
        />
        <rect x="20" y="20" width="96" height="9" rx="4.5" className="fill-card-bg" />
        <rect
          x="20"
          y="38"
          width="64"
          height="9"
          rx="4.5"
          className="fill-card-bg"
          opacity=".6"
        />
      </g>
      <g transform="translate(22 140)">
        <path
          d="M0 18 Q0 0 18 0 H150 Q168 0 168 18 V62 Q168 80 150 80 H62 L22 106 L28 80 H18 Q0 80 0 62 Z"
          className="fill-card-accent"
        />
        <rect x="20" y="20" width="110" height="9" rx="4.5" className="fill-card-bg" />
        <rect
          x="20"
          y="38"
          width="128"
          height="9"
          rx="4.5"
          className="fill-card-bg"
          opacity=".7"
        />
        <rect
          x="20"
          y="56"
          width="74"
          height="9"
          rx="4.5"
          className="fill-card-bg"
          opacity=".5"
        />
      </g>
      <g transform="translate(196 262)">
        <rect width="82" height="34" rx="17" className="fill-card-fg" opacity=".92" />
        <circle cx="26" cy="17" r="5" className="fill-card-bg animate-pulse" />
        <circle
          cx="41"
          cy="17"
          r="5"
          className="fill-card-bg animate-pulse [animation-delay:200ms]"
        />
        <circle
          cx="56"
          cy="17"
          r="5"
          className="fill-card-bg animate-pulse [animation-delay:400ms]"
        />
      </g>
    </Scene>
  )
}

/** Escuchar: dos globos de diálogo. */
export function ListenIllustration() {
  return (
    <Scene label="Dos globos de diálogo que se responden, como una llamada para escuchar al cliente">
      <g transform="translate(26 40)">
        <path
          d="M0 22 Q0 0 22 0 H138 Q160 0 160 22 V78 Q160 100 138 100 H52 L18 132 L24 100 H22 Q0 100 0 78 Z"
          className="fill-card-fg"
        />
        <rect x="24" y="26" width="104" height="10" rx="5" className="fill-card-bg" />
        <rect
          x="24"
          y="48"
          width="78"
          height="10"
          rx="5"
          className="fill-card-bg"
          opacity=".6"
        />
        <rect
          x="24"
          y="70"
          width="92"
          height="10"
          rx="5"
          className="fill-card-bg"
          opacity=".4"
        />
      </g>
      <g transform="translate(112 168)">
        <path
          d="M0 22 Q0 0 22 0 H140 Q162 0 162 22 V70 Q162 92 140 92 H138 L150 124 L106 92 H22 Q0 92 0 70 Z"
          className="fill-card-accent"
        />
        <circle cx="38" cy="46" r="7" className="fill-card-fg animate-pulse" />
        <circle
          cx="62"
          cy="46"
          r="7"
          className="fill-card-fg animate-pulse [animation-delay:200ms]"
        />
        <circle
          cx="86"
          cy="46"
          r="7"
          className="fill-card-fg animate-pulse [animation-delay:400ms]"
        />
      </g>
    </Scene>
  )
}

/** Proponer: documento con precio y tiempos. */
export function ProposeIllustration() {
  return (
    <Scene label="Un documento con la solución, los tiempos y el precio, marcado como aceptado">
      <rect x="54" y="26" width="192" height="256" rx="18" className="fill-card-fg" />
      <rect x="82" y="56" width="96" height="14" rx="7" className="fill-card-accent" />
      <rect
        x="82"
        y="88"
        width="136"
        height="8"
        rx="4"
        className="fill-card-bg"
        opacity=".7"
      />
      <rect
        x="82"
        y="108"
        width="120"
        height="8"
        rx="4"
        className="fill-card-bg"
        opacity=".5"
      />
      <rect
        x="82"
        y="128"
        width="130"
        height="8"
        rx="4"
        className="fill-card-bg"
        opacity=".5"
      />
      <rect
        x="82"
        y="168"
        width="136"
        height="52"
        rx="12"
        className="fill-card-bg"
        opacity=".25"
      />
      <rect x="98" y="186" width="56" height="10" rx="5" className="fill-card-bg" />
      <rect
        x="98"
        y="204"
        width="86"
        height="6"
        rx="3"
        className="fill-card-bg"
        opacity=".6"
      />
      <circle cx="222" cy="252" r="34" className="fill-card-accent" />
      <path
        d="M206 252 L218 264 L240 240"
        fill="none"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-card-bg"
      />
    </Scene>
  )
}

/** Construir: bloques que suben como escalones. */
export function BuildIllustration() {
  const blocks = [
    { x: 30, h: 70 },
    { x: 92, h: 120 },
    { x: 154, h: 170 },
    { x: 216, h: 220 },
  ]
  return (
    <Scene label="Cuatro bloques que suben como escalones, uno por cada avance semanal">
      {blocks.map((b, i) => (
        <g key={b.x}>
          <rect
            x={b.x}
            y={290 - b.h}
            width="54"
            height={b.h}
            rx="12"
            className={i === 3 ? 'fill-card-accent' : 'fill-card-fg'}
            opacity={i === 3 ? 1 : 0.55 + i * 0.15}
          />
          <rect
            x={b.x + 12}
            y={290 - b.h + 14}
            width="30"
            height="7"
            rx="3.5"
            className="fill-card-bg"
            opacity=".8"
          />
        </g>
      ))}
      <path
        d="M40 150 Q130 120 222 54"
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="2 10"
        className="stroke-card-fg"
      />
    </Scene>
  )
}

/** Crecer: gráfico que sube. */
export function GrowIllustration() {
  return (
    <Scene label="Un gráfico de línea que sube con el tiempo">
      <rect
        x="28"
        y="32"
        width="244"
        height="256"
        rx="20"
        className="fill-card-fg"
        opacity=".92"
      />
      {[96, 144, 192].map((y) => (
        <line
          key={y}
          x1="48"
          x2="252"
          y1={y}
          y2={y}
          strokeWidth="2"
          className="stroke-card-bg"
          opacity=".25"
        />
      ))}
      <path
        d="M52 244 L100 206 L148 220 L196 140 L246 76"
        fill="none"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-card-accent"
      />
      {[
        [52, 244],
        [100, 206],
        [148, 220],
        [196, 140],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="8" className="fill-card-bg" />
      ))}
      <circle cx="246" cy="76" r="13" className="fill-card-accent animate-pulse" />
    </Scene>
  )
}

/** Diseño: paleta y curva de dibujo. */
export function DesignIllustration() {
  return (
    <Scene label="Una paleta de colores y una curva de dibujo, que representan el diseño">
      <path
        d="M40 220 C 60 90, 140 60, 170 140 S 250 250, 262 110"
        fill="none"
        strokeWidth="9"
        strokeLinecap="round"
        className="stroke-card-fg"
      />
      {[
        [40, 220],
        [262, 110],
      ].map(([cx, cy]) => (
        <rect
          key={cx}
          x={cx - 9}
          y={cy - 9}
          width="18"
          height="18"
          rx="4"
          className="fill-card-bg stroke-card-fg"
          strokeWidth="5"
        />
      ))}
      <g transform="translate(58 214)">
        <circle cx="26" cy="26" r="26" className="fill-card-accent" />
        <circle cx="82" cy="26" r="26" className="fill-card-fg" />
        <circle cx="138" cy="26" r="26" className="fill-card-fg" opacity=".45" />
      </g>
    </Scene>
  )
}

/** Tecnología: ventana de código. */
export function TechIllustration() {
  return (
    <Scene label="Una ventana con símbolos de código, que representa la tecnología">
      <rect x="28" y="52" width="244" height="216" rx="18" className="fill-card-fg" />
      <circle cx="54" cy="78" r="6" className="fill-card-accent" />
      <circle cx="74" cy="78" r="6" className="fill-card-bg" opacity=".7" />
      <path
        d="M106 160 L72 190 L106 220"
        fill="none"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-card-accent"
      />
      <path
        d="M194 160 L228 190 L194 220"
        fill="none"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-card-accent"
      />
      <path
        d="M162 150 L138 230"
        fill="none"
        strokeWidth="12"
        strokeLinecap="round"
        className="stroke-card-bg"
      />
      <rect
        x="92"
        y="100"
        width="70"
        height="8"
        rx="4"
        className="fill-card-bg"
        opacity=".5"
      />
      <rect
        x="170"
        y="100"
        width="40"
        height="8"
        rx="4"
        className="fill-card-bg"
        opacity=".5"
      />
    </Scene>
  )
}

/** Estrategia: camino con etapas y una meta. */
export function StrategyIllustration() {
  return (
    <Scene label="Un camino con varias etapas que lleva hasta una bandera de meta">
      <path
        d="M44 262 C 44 200, 150 230, 150 170 S 80 120, 150 92 S 236 80, 236 56"
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="2 14"
        className="stroke-card-fg"
      />
      {[
        [44, 262],
        [150, 170],
        [150, 92],
      ].map(([cx, cy], i) => (
        <circle key={cy} cx={cx} cy={cy} r={i === 0 ? 16 : 13} className="fill-card-fg" />
      ))}
      <line
        x1="236"
        y1="56"
        x2="236"
        y2="26"
        strokeWidth="6"
        strokeLinecap="round"
        className="stroke-card-fg"
      />
      <path d="M236 26 H274 L262 40 L274 54 H236 Z" className="fill-card-accent" />
      <circle cx="236" cy="62" r="10" className="fill-card-fg" />
    </Scene>
  )
}
