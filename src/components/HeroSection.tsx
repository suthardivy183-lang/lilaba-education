import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Play, Star } from 'lucide-react'
import { HERO_PILLARS, SITE_META } from '../data/siteData'
import { HeroRibbonSticker, PillarIcon } from './EditorialIcons'
import { EDITORIAL_EASE } from '../lib/motion'
import { HandDrawnUnderline, MaskedLine } from './MotionPrimitives'
import { LiquidButton } from './ui/liquid-glass-button'
import { TiltCard } from './ui/tilt-card'
import { WordRotate } from './ui/word-rotate'

const ROTATING_SUBJECTS = [
  'Strong Basics',
  'Science Labs',
  'Exam & Competitions',
  'Joyful Learning',
]

interface HeroSectionProps {
  onOpenBooking: (presetSlot?: string) => void
  onOpenTour: () => void
}

const FAMILY_AVATARS = [
  { initials: 'SP', bg: '#B54624', text: '#FFFFFF' },
  { initials: 'RK', bg: '#2B56C5', text: '#FFFFFF' },
  { initials: 'NM', bg: '#173E30', text: '#FAF7F0' },
  { initials: 'AJ', bg: '#F2B830', text: '#173E30' },
]

export function HeroSection({ onOpenBooking, onOpenTour }: HeroSectionProps) {
  const collageRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: collageRef,
    offset: ['start end', 'end start'],
  })

  const leftColY = useTransform(scrollYProgress, [0, 1], [14, -18])
  const rightColY = useTransform(scrollYProgress, [0, 1], [-12, 16])

  return (
    <section className="hero-atmosphere relative overflow-x-clip">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-16 sm:pt-14 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Copy Column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2 text-[0.86rem] sm:text-[0.88rem] font-medium text-[#46514B] mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-[#A84321] shrink-0" aria-hidden="true" />
              <span>Std 1–10 · ~10/Batch · AC Rooms &amp; Lab</span>
            </motion.p>

            <h1 className="font-display font-semibold text-[2.5rem] sm:text-[3.25rem] lg:text-[3.4rem] xl:text-[3.8rem] leading-[1.07] tracking-[-0.03em] text-[#1A211D] [text-wrap:initial]">
              <MaskedLine delay={0.06}>
                Where curious minds
              </MaskedLine>
              <span className="relative inline-flex items-baseline gap-3 sm:gap-4 mt-1">
                <MaskedLine delay={0.16} className="italic font-medium text-[#173E30]">
                  rise higher
                </MaskedLine>
                <motion.span
                  initial={{ opacity: 0, scale: 0.85, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 6 }}
                  transition={{ duration: 0.65, delay: 0.45, ease: EDITORIAL_EASE }}
                  className="inline-block translate-y-1 sm:translate-y-2 shrink-0"
                >
                  <HeroRibbonSticker className="w-9 h-10 sm:w-11 sm:h-12" />
                </motion.span>
                <HandDrawnUnderline className="absolute -bottom-2.5 left-0 w-[78%] h-3.5 pointer-events-none" />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: EDITORIAL_EASE }}
              className="mt-7 text-[1.06rem] sm:text-[1.12rem] leading-[1.68] text-[#515C56] max-w-[46ch]"
            >
              A healthy, family-like tuition centre for Std 1 to 10 where{' '}
              <WordRotate words={ROTATING_SUBJECTS} /> click into place — taught personally from
              the very basics by one dedicated mentor, with Sunday tests and our parent app.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <LiquidButton
                variant="forest"
                size="lg"
                onClick={() => onOpenBooking()}
              >
                Send admission enquiry
              </LiquidButton>

              <LiquidButton
                variant="cream"
                size="lg"
                onClick={onOpenTour}
                className="pl-3.5 pr-6 py-3"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#A84321] text-white shadow-xs">
                  <Play className="w-3.5 h-3.5 fill-current translate-x-[1px]" />
                </span>
                See how classes work
              </LiquidButton>
            </motion.div>

            {/* Social Proof Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.46, ease: EDITORIAL_EASE }}
              className="mt-9 flex items-center gap-4"
            >
              <div className="flex -space-x-2.5" aria-hidden="true">
                {FAMILY_AVATARS.map((avatar) => (
                  <span
                    key={avatar.initials}
                    style={{ backgroundColor: avatar.bg, color: avatar.text }}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[0.75rem] font-bold ring-2 ring-[#FAF7F0]"
                  >
                    {avatar.initials}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[0.95rem] font-bold text-[#1A211D]">
                    Mon–Sat · 4–6 PM &amp; 6–8 PM
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[#D99B26]">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="text-[0.86rem] font-semibold text-[#1A211D]">
                      {SITE_META.ratingScore}
                    </span>
                  </span>
                </div>
                <p className="text-[0.85rem] text-[#5C6660]">
                  Dedicated Sunday tests · Bag, diary, file &amp; parent app included
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Staggered Asymmetric 2x2 Editorial Studio Collage */}
          <div ref={collageRef} className="lg:col-span-6 xl:col-span-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-5 max-w-[540px] mx-auto lg:ml-auto lg:mr-0">
              <motion.div style={{ y: leftColY }} className="flex flex-col gap-4 sm:gap-5 pt-6 sm:pt-9">
                <TiltCard maxTilt={5}>
                  <motion.figure
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.68, delay: 0.16, ease: EDITORIAL_EASE }}
                    className="group relative overflow-hidden rounded-[22px] bg-[#EA623E] aspect-square shadow-card-warm"
                  >
                    <img
                      src="/images/hero-1.webp"
                      fetchPriority="high"
                      decoding="async"
                      alt="Smiling primary student holding a notebook against a warm terracotta studio backdrop"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </motion.figure>
                </TiltCard>

                <TiltCard maxTilt={5}>
                  <motion.figure
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.68, delay: 0.3, ease: EDITORIAL_EASE }}
                    className="group relative overflow-hidden rounded-[22px] bg-[#B69EF7] aspect-[4/4.6] shadow-card-warm"
                  >
                    <img
                      src="/images/hero-3.webp"
                      decoding="async"
                      alt="Enthusiastic student reading an illustrated science workbook with a wooden globe"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </motion.figure>
                </TiltCard>
              </motion.div>

              <motion.div style={{ y: rightColY }} className="flex flex-col gap-4 sm:gap-5">
                <TiltCard maxTilt={5}>
                  <motion.figure
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.68, delay: 0.22, ease: EDITORIAL_EASE }}
                    className="group relative overflow-hidden rounded-[22px] bg-[#3B6AF5] aspect-[4/4.6] shadow-card-warm"
                  >
                    <img
                      src="/images/hero-2.webp"
                      fetchPriority="high"
                      decoding="async"
                      alt="Curious middle-school girl reading a hardcover textbook against a cobalt blue backdrop"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </motion.figure>
                </TiltCard>

                <TiltCard maxTilt={5}>
                  <motion.figure
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.68, delay: 0.38, ease: EDITORIAL_EASE }}
                    className="group relative overflow-hidden rounded-[22px] bg-[#F0B43A] aspect-[4/3.4] shadow-card-warm"
                  >
                    <img
                      src="/images/hero-4.webp"
                      decoding="async"
                      alt="Confident student smiling playfully with a folded paper airplane against a marigold wall"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </motion.figure>
                </TiltCard>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Full-Width 3-Pillar Ribbon Strip */}
      <div className="bg-white border-y border-[#ECE6D9]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-7 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 sm:gap-6">
            {HERO_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex items-center sm:justify-center gap-4"
              >
                <PillarIcon type={pillar.id} />
                <div>
                  <p className="font-display text-[1.12rem] font-semibold text-[#1A211D] leading-tight">
                    {pillar.title}
                  </p>
                  <p className="text-[0.86rem] text-[#5E6862] mt-0.5">
                    {pillar.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
