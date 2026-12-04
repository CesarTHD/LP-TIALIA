import { site } from '../../config/site'

/** Selo redondo da marca. O tamanho vem de `className`. */
export function Logo({ className = '' }: { className?: string }) {
  const { emblem } = site.brand
  return (
    <img
      src={emblem.src}
      alt={emblem.alt}
      width={emblem.width}
      height={emblem.height}
      className={`rounded-full ${className}`}
      decoding="async"
    />
  )
}
