import { motion } from 'framer-motion'
import { content } from '../../config/content'
import { isSectionEnabled } from '../../lib/flags'
import { WhatsAppIcon } from '../ui/Icon'
import { Burst, Heart, LogoRing, Swoosh } from '../ui/Ornaments'
import { WhatsAppButton } from '../ui/WhatsAppButton'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const { hero } = content

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-[calc(var(--header-h)+3rem)] pb-16 lg:flex lg:min-h-[min(calc(100svh-4.5rem),860px)] lg:items-center lg:pb-12"
    >
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <h1
            id="hero-title"
            className="text-[3.2rem] leading-[1.06] sm:text-[4.6rem] lg:text-[4.7rem] xl:text-[5.4rem]"
          >
            {hero.title}{' '}
            <span className="relative inline-block text-accent-deep">
              {hero.titleHighlight}
              <Swoosh className="absolute -bottom-3 left-0 h-3.5 w-full text-accent" />
              <Burst className="absolute -top-3 -right-12 size-9 text-accent sm:-top-4 sm:-right-16 sm:size-12" />
            </span>
          </h1>

          <p className="mt-9 max-w-[30rem] text-[1.15rem] leading-[1.6] text-ink sm:text-xl">{hero.subtitle}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton className="btn-primary">
              <WhatsAppIcon className="size-5" strokeWidth={2} />
              {hero.primaryCta}
            </WhatsAppButton>
            {isSectionEnabled('services') && (
              <a href="#cardapio" className="btn-outline">
                {hero.secondaryCta}
              </a>
            )}
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2">
            {hero.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 font-medium">
                <Heart className="size-3.5 -rotate-12 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Foto principal na moldura da logo */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto aspect-square w-full max-w-[560px] lg:mr-0">
            <motion.div
              className="absolute inset-0"
              initial={{ rotate: -50 }}
              animate={{ rotate: 0 }}
              transition={{ duration: 1.6, ease }}
            >
              <LogoRing className="size-full text-primary" />
            </motion.div>
            <img
              src={hero.image.src}
              alt={hero.image.alt}
              width={hero.image.width}
              height={hero.image.height}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-[7%] size-[86%] rounded-full object-cover"
              style={{ objectPosition: hero.image.position }}
            />
            <motion.img
              src={hero.imageSmall.src}
              alt={hero.imageSmall.alt}
              width={hero.imageSmall.width}
              height={hero.imageSmall.height}
              decoding="async"
              className="absolute -bottom-[3%] left-0 size-[35%] rounded-full border-[6px] border-surface object-cover sm:border-8"
              style={{ objectPosition: hero.imageSmall.position }}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
