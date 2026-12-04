import { content } from '../../config/content'
import { WhatsAppIcon } from '../ui/Icon'
import { LogoRing } from '../ui/Ornaments'
import { Reveal } from '../ui/Reveal'
import { WhatsAppButton } from '../ui/WhatsAppButton'

export function Statement() {
  const { statement: s } = content

  return (
    <section id="festas" aria-labelledby="festas-title" className="on-dark overflow-hidden bg-primary py-20 text-white lg:py-24">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <p className="brush label text-primary">{s.eyebrow}</p>
          <h2 id="festas-title" className="mt-6 text-[2.5rem] leading-[1.12] sm:text-[3.6rem] lg:text-[4.2rem]">
            {s.titleBefore} <span className="text-accent">{s.titleHighlight}</span> {s.titleAfter}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{s.text}</p>
          <WhatsAppButton className="btn-accent mt-8" message={s.whatsappMessage}>
            <WhatsAppIcon className="size-5" strokeWidth={2} />
            {s.cta}
          </WhatsAppButton>
          <p className="mt-5 text-sm text-white/70">{s.note}</p>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={0.1}>
          <div className="relative mx-auto aspect-square w-full max-w-[460px]">
            <LogoRing className="absolute inset-0 size-full rotate-90 text-white" />
            <img
              src={s.image.src}
              alt={s.image.alt}
              width={s.image.width}
              height={s.image.height}
              loading="lazy"
              decoding="async"
              className="absolute inset-[7%] size-[86%] rounded-full object-cover"
              style={{ objectPosition: s.image.position }}
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
