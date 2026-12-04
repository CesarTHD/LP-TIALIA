import { content } from '../../config/content'
import { Icon } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'

export function Differentials() {
  const { differentials: d } = content

  return (
    <section aria-labelledby="diferenciais-title" className="overflow-hidden py-20 lg:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {d.image && (
          <Reveal className="lg:col-span-5">
            <img
              src={d.image.src}
              alt={d.image.alt}
              width={d.image.width}
              height={d.image.height}
              loading="lazy"
              decoding="async"
              className="mx-auto aspect-square w-full max-w-[440px] -rotate-2 rounded-[1.75rem] border-[10px] border-white object-cover shadow-[0_18px_40px_-22px_rgb(67_28_3/0.55)] lg:aspect-[4/5]"
              style={{ objectPosition: d.image.position }}
            />
          </Reveal>
        )}

        <div className="lg:col-span-7">
          <Reveal>
            <h2 id="diferenciais-title" className="h-section">
              {d.title}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink">{d.intro}</p>
          </Reveal>
          <ul className="mt-9 divide-y divide-line border-y border-line">
            {d.items.map((item) => (
              <li key={item.title} className="flex items-start gap-5 py-6">
                <Icon name={item.icon} className="mt-0.5 size-9 shrink-0 text-accent-deep" />
                <div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-1 leading-relaxed text-ink">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
