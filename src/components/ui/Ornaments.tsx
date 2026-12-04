/** Elementos gráficos tirados da logo e dos encartes. Usam a cor do texto (currentColor). */

interface Props {
  className?: string
}

export function Heart({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 24 22" className={className} aria-hidden>
      <path
        d="M12 21.5C6.500 17 .8 12.700.8 7.100.8 3.300 3.500.9 6.500.9c2.400 0 4.400 1.400 5.500 3.800C13.100 2.300 15.100.9 17.500.9c3 0 5.700 2.400 5.700 6.200 0 5.600-5.700 9.900-11.200 14.400Z"
        fill="currentColor"
      />
    </svg>
  )
}

/** Traço de caneta que afina nas pontas. */
export function Swoosh({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 300 22" preserveAspectRatio="none" className={className} aria-hidden>
      <path d="M0 21C70 4 185-5 300 8 195 4 85 9 0 21Z" fill="currentColor" />
    </svg>
  )
}

/** Três risquinhos de destaque ao lado dos títulos. */
export function Burst({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 60 60" fill="none" className={className} aria-hidden>
      <path d="M8 34 16 6M22 42 46 18M28 54l27-7" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

/** Anel duplo aberto da logo, usado como moldura das fotos redondas. */
export function LogoRing({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden>
      <g strokeLinecap="round">
        <circle cx="200" cy="200" r="196" pathLength="100" strokeDasharray="90 10" strokeWidth="3" className="stroke-accent" />
        <circle
          cx="200"
          cy="200"
          r="186"
          pathLength="100"
          strokeDasharray="42 5 41 12"
          strokeWidth="5"
          stroke="currentColor"
          transform="rotate(125 200 200)"
        />
      </g>
    </svg>
  )
}
