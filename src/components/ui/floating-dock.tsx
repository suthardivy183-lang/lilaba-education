import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { ArrowUp, MessageSquareText } from 'lucide-react'
import { EDITORIAL_EASE } from '../../lib/motion'
import { LiquidButton } from './liquid-glass-button'

interface FloatingQuickDockProps {
  onOpenEnquiry: () => void
  hidden?: boolean
}

/**
 * 21st.dev-style top reading progress bar + smart floating Liquid Glass quick action dock.
 * Automatically hides when a modal is open or when the inline #enroll form is already on screen.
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

export function FloatingQuickDock({ onOpenEnquiry, hidden = false }: FloatingQuickDockProps) {
  const [pastHero, setPastHero] = useState(false)
  const [enrollInView, setEnrollInView] = useState(false)

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 560)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const target = document.getElementById('enroll')
    if (!target || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        setEnrollInView(entries.some((e) => e.isIntersecting))
      },
      { threshold: 0.15 },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  const visible = pastHero && !enrollInView && !hidden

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
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          className="fixed bottom-4 right-4 sm:bottom-7 sm:right-7 z-40 flex items-center gap-2"
        >
          <LiquidButton
            variant="forest"
            size="sm"
            onClick={onOpenEnquiry}
            className="min-h-[44px] px-4 sm:px-5 py-2.5 text-[0.86rem] sm:text-[0.9rem] shadow-card-lifted"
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
