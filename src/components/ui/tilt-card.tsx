import { useCallback, useRef, type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { cn } from '../../lib/utils'

interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
}

/**
 * Subtle 3D magnetic perspective tilt card for hero studio portraits.
 */
export function TiltCard({ children, className, maxTilt = 5 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0.5)
  const rawY = useMotionValue(0.5)

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 }
  const smoothX = useSpring(rawX, springConfig)
  const smoothY = useSpring(rawY, springConfig)

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt])
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt])

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const node = ref.current
      if (!node) return
      const rect = node.getBoundingClientRect()
      rawX.set((event.clientX - rect.left) / rect.width)
      rawY.set((event.clientY - rect.top) / rect.height)
    },
    [rawX, rawY],
  )

  const handleMouseLeave = useCallback(() => {
    rawX.set(0.5)
    rawY.set(0.5)
  }, [rawX, rawY])

  return (
    <div style={{ perspective: 900 }}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={cn('will-change-transform', className)}
      >
        {children}
      </motion.div>
    </div>
  )
}
