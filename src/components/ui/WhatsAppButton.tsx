import type { MouseEvent, ReactNode } from 'react'
import { isDemo } from '../../lib/flags'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import { useWhatsApp } from './WhatsAppProvider'

interface Props {
  children: ReactNode
  className?: string
  message?: string
  ariaLabel?: string
  onClick?: () => void
}

/**
 * Link de WhatsApp. Fora do modo demonstração é um <a> real (funciona sem JS);
 * no modo demonstração o clique abre o aviso em vez do link.
 */
export function WhatsAppButton({ children, className, message, ariaLabel, onClick }: Props) {
  const { open } = useWhatsApp()
  const href = isDemo ? '#contato' : buildWhatsAppUrl(message)

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.()
    if (isDemo) {
      e.preventDefault()
      open(message)
    }
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel}
      {...(!isDemo && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {children}
    </a>
  )
}
