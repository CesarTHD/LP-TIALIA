import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { site } from '../../config/site'
import { isDemo } from '../../lib/flags'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import { DemoModal } from './DemoModal'

interface WhatsAppContextValue {
  /** Abre o WhatsApp (ou o aviso de demonstração) com a mensagem informada. */
  open: (message?: string) => void
  isDemo: boolean
}

const WhatsAppContext = createContext<WhatsAppContextValue | null>(null)

export function WhatsAppProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState<string | null>(null)

  const open = useCallback((message?: string) => {
    const text = message ?? site.contact.whatsapp.defaultMessage
    if (isDemo) {
      setPending(text)
      return
    }
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer')
  }, [])

  return (
    <WhatsAppContext.Provider value={{ open, isDemo }}>
      {children}
      <DemoModal message={pending} onClose={() => setPending(null)} />
    </WhatsAppContext.Provider>
  )
}

export function useWhatsApp() {
  const ctx = useContext(WhatsAppContext)
  if (!ctx) throw new Error('useWhatsApp deve ser usado dentro de <WhatsAppProvider>')
  return ctx
}
