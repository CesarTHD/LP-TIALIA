import { content } from '../../config/content'
import { WhatsAppIcon } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'
import { WhatsAppButton } from '../ui/WhatsAppButton'

export function CallToAction() {
  const { cta } = content

  return (
    <section id="como-pedir" aria-labelledby="como-pedir-title" className="bg-accent py-20 lg:py-24">
      <div className="container-x">
        <Reveal>
          <h2 id="como-pedir-title" className="h-section">
            {cta.title}
          </h2>
        </Reveal>
        <ol className="mt-10 grid gap-9 md:grid-cols-3 md:gap-10">
          {cta.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.08} className="flex gap-5 md:block">
              <span aria-hidden className="block w-9 shrink-0 font-script text-[3.6rem] leading-none text-white md:text-[4.5rem]">
                {i + 1}
              </span>
              <div className="md:mt-4">
                <h3 className="text-2xl font-bold">{step.title}</h3>
                <p className="mt-2 max-w-xs text-lg leading-snug">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <WhatsAppButton className="btn-primary mt-12 w-full sm:w-auto">
          <WhatsAppIcon className="size-5" strokeWidth={2} />
          {cta.button}
        </WhatsAppButton>
      </div>
    </section>
  )
}
