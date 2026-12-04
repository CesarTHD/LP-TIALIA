import { content } from '../../config/content'
import { site } from '../../config/site'
import type { Service } from '../../config/types'
import { isDemo } from '../../lib/flags'
import { WhatsAppIcon } from '../ui/Icon'
import { Heart, Swoosh } from '../ui/Ornaments'
import { Reveal } from '../ui/Reveal'
import { WhatsAppButton } from '../ui/WhatsAppButton'

const fullName = (item: Service) => [item.kicker, item.title].filter(Boolean).join(' ')

const messageFor = (item: Service) =>
  item.whatsappMessage ??
  content.services.whatsappMessageTemplate
    .replace(/\{servico\}/g, fullName(item).toLowerCase())
    .replace(/\{empresa\}/g, site.name)

function Photo({ item, className }: { item: Service; className: string }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={item.image.src}
        alt={item.image.alt}
        width={item.image.width}
        height={item.image.height}
        loading="lazy"
        decoding="async"
        className="size-full object-cover transition-transform duration-700 ease-soft group-hover:scale-105"
        style={{ objectPosition: item.image.position }}
      />
    </div>
  )
}

export function Services() {
  const { services } = content
  const main = services.items.filter((i) => i.flavors?.length)
  const more = services.items.filter((i) => !i.flavors?.length)

  return (
    <section id="cardapio" aria-labelledby="cardapio-title" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="cardapio-title" className="h-section">
            {services.title}
          </h2>
          <Swoosh className="mx-auto mt-3 h-3 w-48 text-accent" />
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink">{services.intro}</p>
        </Reveal>

        {/* Linha mini, com sabores */}
        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {main.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 0.08}>
              <article className="group grid h-full overflow-hidden rounded-[1.75rem] bg-surface sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-[auto_1fr]">
                <Photo item={item} className="aspect-[5/4] sm:aspect-square lg:aspect-[5/4]" />
                <div className="flex flex-col p-6 sm:p-8 lg:p-7">
                  <h3 className="font-script text-[2.5rem] leading-none">
                    <span className="text-[1.9rem] text-accent-deep">{item.kicker}</span> {item.title}
                  </h3>
                  <p className="mt-3 text-ink">{item.description}</p>
                  <ul className="mt-5 mb-7 space-y-2" aria-label="Sabores">
                    {item.flavors!.map((f) => (
                      <li key={f.name + f.detail} className="flex items-baseline gap-2.5">
                        <Heart className="size-3 shrink-0 -rotate-12 text-accent" />
                        <span>
                          <span className="label">{f.name}</span> {f.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <WhatsAppButton message={messageFor(item)} className="btn-primary mt-auto w-full">
                    <WhatsAppIcon className="size-5" strokeWidth={2} />
                    {services.itemCta} {fullName(item).toLowerCase()}
                  </WhatsAppButton>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        {/* Demais produtos */}
        <Reveal className="mt-20">
          <h3 className="font-script text-[2rem] leading-tight sm:text-[2.4rem]">{services.moreTitle}</h3>
        </Reveal>
        <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 lg:grid-cols-4">
          {more.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 0.06}>
              <article className="group flex h-full flex-col">
                <Photo item={item} className="aspect-square rounded-[1.5rem]" />
                <h4 className="mt-4 text-lg leading-tight font-bold sm:text-xl">{item.title}</h4>
                <p className="mt-1.5 mb-3 text-[0.98rem] leading-snug text-ink">{item.description}</p>
                <WhatsAppButton
                  message={messageFor(item)}
                  ariaLabel={`${services.itemCta} ${item.title.toLowerCase()} pelo WhatsApp`}
                  className="mt-auto inline-flex items-center gap-2 self-start border-b-2 border-accent py-1.5 font-semibold transition-colors hover:text-accent-deep"
                >
                  <WhatsAppIcon className="size-4" strokeWidth={2} />
                  {services.itemCta}
                </WhatsAppButton>
              </article>
            </Reveal>
          ))}
        </ul>

        {isDemo && <p className="mt-10 text-sm text-ink">{services.demoNote}</p>}
      </div>
    </section>
  )
}
