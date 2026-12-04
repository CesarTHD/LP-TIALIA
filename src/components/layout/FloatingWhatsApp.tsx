import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { WhatsAppIcon } from '../ui/Icon'
import { WhatsAppButton } from '../ui/WhatsAppButton'

/** Botão flutuante: aparece após a primeira dobra para não competir com os CTAs do hero. */
export function FloatingWhatsApp({ hidden }: { hidden?: boolean }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.75)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && !hidden && (
        <motion.div
          className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 sm:right-6 sm:bottom-6"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <WhatsAppButton
            ariaLabel="Fazer pedido pelo WhatsApp"
            className="grid size-15 place-items-center rounded-full border-3 border-white bg-primary text-white shadow-[0_10px_24px_-8px_rgb(67_28_3/0.6)] transition-colors duration-300 hover:bg-accent hover:text-primary"
          >
            <WhatsAppIcon className="size-7" />
          </WhatsAppButton>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
