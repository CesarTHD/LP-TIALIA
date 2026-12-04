import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface Props {
  children: ReactNode
  className?: string
  delay?: number
  /** deslocamento vertical inicial em px */
  y?: number
  as?: 'div' | 'li' | 'span'
}

/** Entrada suave ao rolar a página (respeita prefers-reduced-motion via MotionConfig). */
export function Reveal({ children, className, delay = 0, y = 20, as = 'div' }: Props) {
  const Cmp = motion[as]
  return (
    <Cmp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Cmp>
  )
}
