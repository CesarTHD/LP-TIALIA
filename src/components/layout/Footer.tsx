import { site } from '../../config/site'
import { content } from '../../config/content'
import { isDemo } from '../../lib/flags'
import { navItems } from '../../lib/nav'
import { Logo } from '../ui/Logo'
import { WhatsAppButton } from '../ui/WhatsAppButton'

export function Footer() {
  const { footer } = content
  const { contact, legal } = site
  const year = new Date().getFullYear()
  const legalLines = [legal.technicalResponsible, ...(legal.extraLines ?? [])].filter(
    (line): line is string => Boolean(line),
  )
  const link = 'inline-block py-1 text-white/85 transition-colors hover:text-accent'

  return (
    <footer className="on-dark bg-primary text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-12">
        <div className="flex items-center gap-6 md:col-span-6">
          <Logo className="size-28 shrink-0" />
          <p className="max-w-[14rem] font-script text-2xl leading-snug">{site.slogan}</p>
        </div>

        <nav aria-label="Navegação do rodapé" className="md:col-span-3">
          <p className="label text-accent">{footer.navTitle}</p>
          <ul className="mt-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="label text-accent">{footer.contactTitle}</p>
          <ul className="mt-3">
            <li>
              <WhatsAppButton className={link}>{contact.whatsapp.display}</WhatsAppButton>
            </li>
            <li>
              <a href={contact.instagram.url} target="_blank" rel="noopener noreferrer" className={link}>
                {contact.instagram.handle}
              </a>
            </li>
            {contact.address && <li className="text-white/85">{contact.address}</li>}
          </ul>
        </div>
      </div>

      <div className="border-t border-line-light">
        {/* pr-16: espaço para o botão flutuante */}
        <div className="container-x py-6 text-sm leading-relaxed text-white/70">
          <div className="space-y-2 pr-16">
            {legalLines.length > 0
              ? legalLines.map((line) => <p key={line}>{line}</p>)
              : isDemo && <p>{footer.legalPlaceholder}</p>}
            <p>
              © {year} {site.name}. {footer.rights} {isDemo && site.demo.footerNotice}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
