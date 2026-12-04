import { content } from '../../config/content'
import { site } from '../../config/site'
import { InstagramIcon } from '../ui/Icon'
import { Heart } from '../ui/Ornaments'
import { Reveal } from '../ui/Reveal'

const frame =
  'rounded-[1.5rem] border-[8px] border-white object-cover shadow-[0_18px_40px_-22px_rgb(67_28_3/0.55)] sm:border-[10px]'

export function About() {
  const { about } = content

  return (
    <section id="sobre" aria-labelledby="sobre-title" className="overflow-hidden py-20 lg:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-6">
          <h2 id="sobre-title" className="h-section">
            {about.title}
          </h2>
          {about.paragraphs.map((p) => (
            <p key={p} className="mt-6 max-w-xl text-lg leading-relaxed text-ink">
              {p}
            </p>
          ))}
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
            {about.values.map((v) => (
              <li key={v} className="flex items-center gap-2 font-medium">
                <Heart className="size-3.5 -rotate-12 text-accent" />
                {v}
              </li>
            ))}
          </ul>
          <a href={site.contact.instagram.url} target="_blank" rel="noopener noreferrer" className="btn-outline mt-8">
            <InstagramIcon className="size-5" strokeWidth={2} />
            Seguir {site.contact.instagram.handle}
          </a>
        </Reveal>

        <Reveal className="lg:col-span-6" delay={0.1}>
          <div className="relative mx-auto max-w-[540px] pb-14">
            <img
              src={about.image.src}
              alt={about.image.alt}
              width={about.image.width}
              height={about.image.height}
              loading="lazy"
              decoding="async"
              className={`ml-auto aspect-[10/11] w-[76%] rotate-2 ${frame}`}
            />
            <img
              src={about.imageSmall.src}
              alt={about.imageSmall.alt}
              width={about.imageSmall.width}
              height={about.imageSmall.height}
              loading="lazy"
              decoding="async"
              className={`absolute bottom-0 left-0 aspect-square w-[46%] -rotate-3 ${frame}`}
              style={{ objectPosition: about.imageSmall.position }}
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
