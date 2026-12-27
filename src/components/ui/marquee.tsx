import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface MarqueeProps {
  children: ReactNode
  reverse?: boolean
  pauseOnHover?: boolean
  className?: string
  durationSeconds?: number
}

/**
 * 21st.dev-style infinite horizontal marquee with seamless GPU loop and edge fade.
 */
export function Marquee({
  children,
  reverse = false,
  pauseOnHover = true,
  className,
  durationSeconds = 36,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        'marquee-mask group relative flex overflow-hidden [--gap:1rem]',
        className,
      )}
      style={{ '--marquee-duration': `${durationSeconds}s` } as React.CSSProperties}
    >
      <div
        className={cn(
          'marquee-track flex shrink-0 items-center gap-[var(--gap)] pr-[var(--gap)]',
          reverse && 'marquee-reverse',
          pauseOnHover && 'group-hover:[animation-play-state:paused]',
        )}
      >
        {children}
      </div>
      <div
        aria-hidden="true"
        className={cn(
          'marquee-track flex shrink-0 items-center gap-[var(--gap)] pr-[var(--gap)]',
          reverse && 'marquee-reverse',
          pauseOnHover && 'group-hover:[animation-play-state:paused]',
        )}
      >
        {children}
      </div>
    </div>
  )
}
