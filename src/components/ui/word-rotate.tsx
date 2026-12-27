import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EDITORIAL_EASE } from '../../lib/motion'
import { cn } from '../../lib/utils'

interface WordRotateProps {
  words: string[]
  durationMs?: number
  className?: string
}

/**
 * 21st.dev / Magic UI vertical rotating word highlight.
 */
export function WordRotate({
  words,
  durationMs = 2600,
  className,
}: WordRotateProps) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length)
    }, durationMs)
    return () => window.clearInterval(timer)
  }, [words.length, durationMs])

  return (
    <span className="inline-flex align-baseline overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ y: '75%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-75%', opacity: 0 }}
          transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
          className={cn('inline-block font-semibold text-[#173E30]', className)}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
