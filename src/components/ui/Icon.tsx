import type { SVGProps } from 'react'
import { CookingPot, PackageCheck, Snowflake, type LucideIcon } from 'lucide-react'
import type { IconKey } from '../../config/types'

type IconProps = SVGProps<SVGSVGElement> & { strokeWidth?: number }

const base = (props: IconProps) => ({
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: props.strokeWidth ?? 1.9,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  ...props,
})

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m3 21 1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  )
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </svg>
  )
}

/**
 * Ícones disponíveis para os diferenciais (chave usada em content.ts).
 * Para adicionar outro: importe-o do lucide-react, registre aqui e inclua a chave em `IconKey` (types.ts).
 */
const registry: Record<IconKey, LucideIcon> = {
  snowflake: Snowflake,
  'cooking-pot': CookingPot,
  'package-check': PackageCheck,
}

/** Renderiza um ícone a partir da chave definida no conteúdo (content.ts). */
export function Icon({ name, className }: { name: IconKey; className?: string }) {
  const Cmp = registry[name]
  return <Cmp className={className} strokeWidth={1.75} aria-hidden />
}
