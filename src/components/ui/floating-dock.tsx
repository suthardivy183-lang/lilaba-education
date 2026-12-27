import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { ArrowUp, MessageSquareText } from 'lucide-react'
import { EDITORIAL_EASE } from '../../lib/motion'
import { LiquidButton } from './liquid-glass-button'

interface FloatingQuickDockProps {
  onOpenEnquiry: () => void
}

/**
 * 21st.dev-style top reading progress bar + floating Liquid Glass quick action dock.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#173E30] via-[#A84321] to-[#F2B830] pointer-events-none"
    />
  )
}

export function FloatingQuickDock({ onOpenEnquiry }: FloatingQuickDockProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.94 }}
          transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
          className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex items-center gap-2.5"
        >
          <LiquidButton
            variant="forest"
            size="sm"
            onClick={onOpenEnquiry}
            className="px-5 py-3 shadow-card-lifted"
          >
            <MessageSquareText className="w-4 h-4" />
            <span>Quick enquiry</span>
          </LiquidButton>

          <LiquidButton
            variant="cream"
            size="sm"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-11 h-11 p-0"
          >
            <ArrowUp className="w-4 h-4" />
          </LiquidButton>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
