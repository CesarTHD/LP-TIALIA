import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { site } from '../../config/site'
import { content } from '../../config/content'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolled } from '../../hooks/useScrolled'
import { navItems } from '../../lib/nav'
import { InstagramIcon, WhatsAppIcon } from '../ui/Icon'
import { Logo } from '../ui/Logo'
import { WhatsAppButton } from '../ui/WhatsAppButton'

interface Props {
  menuOpen: boolean
  onMenuChange: (open: boolean) => void
}

export function Header({ menuOpen, onMenuChange }: Props) {
  const scrolled = useScrolled()
  const active = useActiveSection(['inicio', ...navItems.map((i) => i.href.slice(1))])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onMenuChange(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen, onMenuChange])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] bg-surface transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_6px_20px_-12px_rgb(67_28_3/0.5)]' : ''
        }`}
      >
        <div className="container-x flex h-full items-center justify-between">
          {/* No topo, o selo passa um pouco da barra, como um adesivo */}
          <a href="#inicio" aria-label={`${site.name}, voltar ao início`} className="relative z-10 self-start pt-[7px]">
            <Logo
              className={`transition-[width,height] duration-300 ${scrolled ? 'size-[62px]' : 'size-[84px] lg:size-[104px]'}`}
            />
          </a>

          <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => {
                const isActive = active === item.href.slice(1)
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'true' : undefined}
                      className={`block border-b-2 py-1.5 font-medium transition-colors hover:text-accent-deep ${
                        isActive ? 'border-accent' : 'border-transparent'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
            <WhatsAppButton className="btn-primary !px-6 !py-3">
              <WhatsAppIcon className="size-5" strokeWidth={2} />
              {content.nav.cta}
            </WhatsAppButton>
          </nav>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-4 py-2 font-semibold lg:hidden"
            onClick={() => onMenuChange(true)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            Menu
            <Menu className="size-5" strokeWidth={2} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="on-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-primary text-white lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="container-x flex shrink-0 items-start justify-between pt-[7px]">
              <Logo className="size-[84px]" />
              <button
                type="button"
                className="mt-2 -mr-2 p-2"
                onClick={() => onMenuChange(false)}
                aria-label="Fechar menu"
                autoFocus
              >
                <X className="size-8" strokeWidth={2} />
              </button>
            </div>

            <nav aria-label="Navegação" className="container-x flex flex-1 flex-col justify-center py-8">
              <ul>
                {navItems.map((item) => (
                  <li key={item.href} className="border-b border-line-light">
                    <a
                      href={item.href}
                      onClick={() => onMenuChange(false)}
                      className="block py-4 font-script text-[2.3rem] leading-tight"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <WhatsAppButton className="btn-accent mt-10 w-full" onClick={() => onMenuChange(false)}>
                <WhatsAppIcon className="size-5" strokeWidth={2} />
                {content.nav.cta}
              </WhatsAppButton>
              <a
                href={site.contact.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 self-center py-2 text-white/85"
              >
                <InstagramIcon className="size-5" />
                {site.contact.instagram.handle}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
