import { useState, type ComponentType } from 'react'
import { MotionConfig } from 'framer-motion'
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { About } from './components/sections/About'
import { CallToAction } from './components/sections/CallToAction'
import { Contact } from './components/sections/Contact'
import { Differentials } from './components/sections/Differentials'
import { Hero } from './components/sections/Hero'
import { Statement } from './components/sections/Statement'
import { MarqueeBand } from './components/sections/MarqueeBand'
import { Services } from './components/sections/Services'
import { WhatsAppProvider } from './components/ui/WhatsAppProvider'
import type { SectionId } from './config/types'
import { isSectionEnabled } from './lib/flags'

/** Ordem das seções. Para ligar/desligar, use `sections` em src/config/site.ts. */
const SECTIONS: { id: SectionId; Component: ComponentType }[] = [
  { id: 'services', Component: Services },
  { id: 'differentials', Component: Differentials },
  { id: 'statement', Component: Statement },
  { id: 'about', Component: About },
  { id: 'cta', Component: CallToAction },
  { id: 'contact', Component: Contact },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <WhatsAppProvider>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Pular para o conteúdo
        </a>
        <Header menuOpen={menuOpen} onMenuChange={setMenuOpen} />
        <main id="conteudo">
          <Hero />
          {isSectionEnabled('services') && <MarqueeBand />}
          {SECTIONS.filter((s) => isSectionEnabled(s.id)).map(({ id, Component }) => (
            <Component key={id} />
          ))}
        </main>
        <Footer />
        <FloatingWhatsApp hidden={menuOpen} />
      </WhatsAppProvider>
    </MotionConfig>
  )
}
