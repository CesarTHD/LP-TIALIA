import type { ReactNode } from 'react'

/** Faixa com rolagem infinita (pausa ao passar o mouse). */
export function Marquee({ items, separator }: { items: string[]; separator: ReactNode }) {
  const row = (
    <ul className="flex shrink-0 items-center">
      {[...items, ...items].map((item, i) => (
        <li key={i} className="flex items-center">
          <span className="px-6 font-script text-[1.5rem] whitespace-nowrap sm:text-[1.8rem]">{item}</span>
          {separator}
        </li>
      ))}
    </ul>
  )
  return (
    <div className="group flex overflow-hidden">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {row}
        {row}
      </div>
    </div>
  )
}
