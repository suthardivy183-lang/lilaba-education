import { useCallback, useRef, type MouseEvent, type ReactNode } from 'react'
import { motion, type HTMLMotionProps } from 'motion/react'
import { EDITORIAL_EASE } from '../../lib/motion'
import { cn } from '../../lib/utils'

export type LiquidButtonVariant = 'forest' | 'cream' | 'gold'
export type LiquidButtonSize = 'sm' | 'md' | 'lg'

export interface LiquidButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode
  variant?: LiquidButtonVariant
  size?: LiquidButtonSize
  className?: string
}

const VARIANT_STYLES: Record<LiquidButtonVariant, string> = {
  forest: [
    'bg-[#173E30]/90 text-[#FAF7F0]',
    'border border-white/25',
    'shadow-[0_10px_28px_-8px_rgba(23,62,48,0.45),0_2px_6px_rgba(23,62,48,0.18)]',
    'hover:bg-[#133528]/95',
  ].join(' '),
  cream: [
    'bg-white/68 text-[#1A211D]',
    'border border-white/85',
    'shadow-[0_10px_28px_-10px_rgba(23,62,48,0.18),0_2px_6px_rgba(23,62,48,0.08)]',
    'hover:bg-white/82',
  ].join(' '),
  gold: [
    'bg-[#F2B830]/94 text-[#173E30]',
    'border border-white/45',
    'shadow-[0_12px_30px_-8px_rgba(12,32,24,0.42),0_2px_6px_rgba(242,184,48,0.28)]',
    'hover:bg-[#F5C042]',
  ].join(' '),
}

const BEVEL_SHADOWS: Record<LiquidButtonVariant, string> = {
  forest:
    'inset 0 1.5px 1px rgba(255,255,255,0.48), inset 2px 2px 4px -1px rgba(255,255,255,0.28), inset -2px -2px 4px -1px rgba(255,255,255,0.16), inset 0 -4px 8px rgba(6,20,14,0.34)',
  cream:
    'inset 0 2px 1.5px rgba(255,255,255,0.96), inset 3px 3px 5px -2px rgba(255,255,255,0.9), inset -2px -2px 4px -1px rgba(23,62,48,0.12), inset 0 -3px 7px rgba(23,62,48,0.08)',
  gold:
    'inset 0 1.5px 1px rgba(255,255,255,0.78), inset 2px 2px 4px -1px rgba(255,255,255,0.45), inset -2px -2px 4px -1px rgba(133,84,8,0.2), inset 0 -3px 7px rgba(120,76,4,0.22)',
}

const SIZE_STYLES: Record<LiquidButtonSize, string> = {
  sm: 'px-5 py-2.5 text-[0.9rem] gap-2',
  md: 'px-7 py-3.5 text-[0.95rem] gap-2.5',
  lg: 'px-7 py-4 text-[0.98rem] gap-3',
}

/**
 * Shared SVG refraction filter (inspired by 21st.dev liquid-glass-button).
 * Render once near the root so every LiquidButton shares the same optical lens filter.
 */
export function LiquidGlassFilterDefs() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
      focusable="false"
    >
      <defs>
        <filter
          id="lilaba-liquid-glass"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.045 0.045"
            numOctaves="1"
            seed="2"
            result="turbulence"
          />
          <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="blurredNoise"
            scale="46"
            xChannelSelector="R"
            yChannelSelector="B"
            result="displaced"
          />
          <feGaussianBlur in="displaced" stdDeviation="1.4" result="finalBlur" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  )
}

export function LiquidButton({
  children,
  variant = 'forest',
  size = 'md',
  className,
  onMouseMove,
  onMouseLeave,
  type = 'button',
  ...props
}: LiquidButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const node = buttonRef.current
      if (node) {
        const rect = node.getBoundingClientRect()
        const x = ((event.clientX - rect.left) / rect.width) * 100
        const y = ((event.clientY - rect.top) / rect.height) * 100
        node.style.setProperty('--liquid-x', `${x.toFixed(1)}%`)
        node.style.setProperty('--liquid-y', `${y.toFixed(1)}%`)
        node.style.setProperty('--liquid-glint-opacity', '1')
      }
      onMouseMove?.(event)
    },
    [onMouseMove],
  )

  const handleMouseLeave = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const node = buttonRef.current
      if (node) {
        node.style.setProperty('--liquid-glint-opacity', '0')
      }
      onMouseLeave?.(event)
    },
    [onMouseLeave],
  )

  return (
    <motion.button
      ref={buttonRef}
      type={type}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'liquid-glass-btn group relative isolate inline-flex items-center justify-center overflow-hidden rounded-full font-semibold transition-colors duration-200 cursor-pointer select-none',
        VARIANT_STYLES[variant],
        SIZE_STYLES[size],
        className,
      )}
      {...props}
    >
      {/* Layer 1: Optical backdrop refraction lens */}
      <span
        aria-hidden="true"
        className="liquid-glass-lens pointer-events-none absolute inset-0 -z-10 rounded-full"
      />

      {/* Layer 2: 3D liquid glass inner bevel + top specular highlight */}
      <span
        aria-hidden="true"
        style={{ boxShadow: BEVEL_SHADOWS[variant] }}
        className="pointer-events-none absolute inset-0 rounded-full"
      />

      {/* Layer 3: Upper curved glass dome reflection */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-3 top-[2px] h-[44%] rounded-full bg-gradient-to-b to-transparent',
          variant === 'cream'
            ? 'from-white/85 via-white/35'
            : variant === 'gold'
              ? 'from-white/55 via-white/20'
              : 'from-white/30 via-white/10',
        )}
      />

      {/* Layer 4: Cursor-reactive liquid light glint */}
      <span
        aria-hidden="true"
        className="liquid-glass-glint pointer-events-none absolute inset-0 rounded-full"
      />

      {/* Layer 5: Isolated sharp foreground label */}
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
    </motion.button>
  )
}
