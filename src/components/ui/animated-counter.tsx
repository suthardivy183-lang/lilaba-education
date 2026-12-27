import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'motion/react'
import { EDITORIAL_EASE } from '../../lib/motion'

interface AnimatedCounterProps {
  to: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
}

/**
 * 21st.dev Number Ticker powered by Motion animate() when scrolled into view.
 */
export function AnimatedCounter({
  to,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.4,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 'some' })
  const [displayValue, setDisplayValue] = useState<string>(() =>
    decimals > 0 ? to.toFixed(decimals) : to.toLocaleString('en-IN'),
  )

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, to, {
      duration,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => {
        setDisplayValue(
          decimals > 0
            ? latest.toFixed(decimals)
            : Math.round(latest).toLocaleString('en-IN'),
        )
      },
    })
    return () => controls.stop()
  }, [isInView, to, decimals, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  )
}
