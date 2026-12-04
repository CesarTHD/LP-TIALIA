import type { ReactNode } from 'react'
import { site } from '../../config/site'
import { content } from '../../config/content'
import { isDemo } from '../../lib/flags'
import { Reveal } from '../ui/Reveal'
import { WhatsAppButton } from '../ui/WhatsAppButton'

const link = 'underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent-deep'

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:items-baseline">
      <dt className="label text-accent-deep">{label}</dt>
      <dd className="text-xl font-semibold">{children}</dd>
    </div>
  )
}

export function Contact() {
  const { contact: c } = content
  const info = site.contact
  const pending = <span className="text-base font-normal text-ink">{c.pendingLabel}</span>

  return (
    <section id="contato" aria-labelledby="contato-title" className="bg-white py-20 lg:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <h2 id="contato-title" className="h-section">
            {c.title}
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-ink">{c.text}</p>

          <dl className="mt-8 divide-y divide-line border-y border-line">
            <Row label={c.labels.whatsapp}>
              <WhatsAppButton className={link} ariaLabel={`Conversar pelo WhatsApp ${info.whatsapp.display}`}>
                {info.whatsapp.display}
              </WhatsAppButton>
            </Row>
            <Row label={c.labels.instagram}>
              <a href={info.instagram.url} target="_blank" rel="noopener noreferrer" className={link}>
                {info.instagram.handle}
              </a>
            </Row>
            {info.email && (
              <Row label={c.labels.email}>
                <a href={`mailto:${info.email}`} className={link}>
                  {info.email}
                </a>
              </Row>
            )}
            {(info.address || isDemo) && (
              <Row label={c.labels.address}>
                {info.address ? <address className="not-italic">{info.address}</address> : pending}
                {info.address && info.directionsUrl && (
                  <a href={info.directionsUrl} target="_blank" rel="noopener noreferrer" className={`text-base ${link}`}>
                    Como chegar
                  </a>
                )}
              </Row>
            )}
            {(info.openingHours?.length || isDemo) && (
              <Row label={c.labels.hours}>
                {info.openingHours?.length ? info.openingHours.map((h) => <p key={h}>{h}</p>) : pending}
              </Row>
            )}
          </dl>
        </Reveal>

        {/* Mapa, quando houver endereço confirmado; até lá, a logo */}
        <Reveal delay={0.1} className="lg:col-span-5">
          {info.mapEmbedUrl ? (
            <iframe
              src={info.mapEmbedUrl}
              title={`Mapa: ${site.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[420px] w-full rounded-[1.75rem]"
            />
          ) : (
            <img
              src={site.brand.logo.src}
              alt={site.brand.logo.alt}
              width={site.brand.logo.width}
              height={site.brand.logo.height}
              loading="lazy"
              decoding="async"
              className="mx-auto w-full max-w-[320px] lg:mr-0 lg:max-w-[420px]"
            />
          )}
        </Reveal>
      </div>
    </section>
  )
}
