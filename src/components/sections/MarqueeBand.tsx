import { content } from '../../config/content'
import { Marquee } from '../ui/Effects'
import { Heart } from '../ui/Ornaments'

/** Faixa rolante com os nomes dos produtos, logo abaixo do hero. */
export function MarqueeBand() {
  return (
    <div className="bg-primary py-4 text-white" aria-hidden>
      <Marquee
        items={content.services.items.map((s) => [s.kicker, s.title].filter(Boolean).join(' '))}
        separator={<Heart className="size-4 shrink-0 -rotate-12 text-accent" />}
      />
    </div>
  )
}
