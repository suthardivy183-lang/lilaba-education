import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { EDITORIAL_EASE } from '../lib/motion'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

export function EditorialReveal({
  children,
  delay = 0,
  y = 18,
  className,
}: RevealProps) {
  return (
    <motion.div
      initial={{ y }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.58, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface MaskedHeadlineProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function MaskedLine({ children, delay = 0, className }: MaskedHeadlineProps) {
  return (
    <span className="block overflow-hidden pb-1">
      <motion.span
        className={className ? `block ${className}` : 'block'}
        initial={{ y: '100%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.68, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function HandDrawnUnderline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 18"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
    >
      <motion.path
        d="M4 12.5C58 5.2 146 3.5 256 10.5"
        stroke="#F2B830"
        strokeWidth="4.2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.85, delay: 0.36, ease: EDITORIAL_EASE }}
      />
    </svg>
  )
}
