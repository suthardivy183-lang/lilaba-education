import { motion } from 'motion/react'
import { Building2, HeartHandshake, Smartphone, Sparkles } from 'lucide-react'
import { SHOWCASE_FEATURES, type ShowcaseFeature } from '../data/siteData'
import { EDITORIAL_EASE } from '../lib/motion'
import { EditorialReveal } from './MotionPrimitives'
import { SpotlightCard } from './ui/spotlight-card'

const FEATURE_ICON_MAP: Record<ShowcaseFeature['id'], typeof Sparkles> = {
  adaptive: Sparkles,
  mentors: HeartHandshake,
  focused: Building2,
  reports: Smartphone,
}

export function MentorShowcase() {
  return (
    <section id="why-lilaba" className="bg-[#173E30] text-[#F7F5EE] py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Narrative + Male Mentor AC Classroom Photo */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <h2 className="font-display font-semibold text-[2.25rem] sm:text-[2.85rem] lg:text-[3.05rem] leading-[1.07] tracking-[-0.025em] text-[#FAF7F0]">
                Built like a family — patient, warm, personal
              </h2>
              <p className="mt-5 text-[0.98rem] leading-[1.68] text-[#CFE0D7] max-w-[44ch]">
                Not a strict coaching hall. At Lilaba Education in Yogi Chowk, Surat,{' '}
                <strong className="font-semibold text-[#FAF7F0]">Devendrabhai Suthar Sir</strong>{' '}
                mentors around 10 students per batch from the very basics inside comfortable AC
                classrooms — with our own science lab, library, and parent tracking app.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.14} className="mt-8">
              <figure className="relative overflow-hidden rounded-[22px] bg-[#113025]">
                <img
                  src="/images/classroom-mentor.webp"
                  alt="Friendly Indian male teacher warmly guiding a small mixed group of smiling students in an air-conditioned classroom with library shelves"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[16/10] object-cover"
                />
                <figcaption className="px-5 py-3.5 bg-[#123327] text-[0.84rem] text-[#CFE0D7] flex items-center justify-between gap-4">
                  <span>Mentor: Devendrabhai Suthar · Yogi Chowk, Surat</span>
                  <span className="font-semibold text-[#F2B830]">~10 students</span>
                </figcaption>
              </figure>
            </EditorialReveal>
          </div>

          {/* Right 2x2 Deep-Sage Spotlight Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:pt-2">
            {SHOWCASE_FEATURES.map((feature, idx) => {
              const Icon = FEATURE_ICON_MAP[feature.id]
              return (
                <motion.div
                  key={feature.id}
                  initial={{ y: 16 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                >
                  <SpotlightCard
                    spotlightColor="rgba(242, 184, 48, 0.16)"
                    className="h-full rounded-[22px] bg-white/[0.06] hover:bg-white/[0.09] border border-white/[0.11] p-7 sm:p-8 transition-colors duration-300"
                  >
                    <div className="flex items-center gap-3.5 mb-3.5">
                      <span
                        className="inline-flex items-center justify-center w-10 h-10 rounded-[11px] bg-[#F2B830] text-[#173E30] shrink-0"
                        aria-hidden="true"
                      >
                        <Icon className="w-5 h-5 stroke-[2.2]" />
                      </span>
                      <h3 className="font-display text-[1.26rem] font-semibold tracking-[-0.015em] text-[#FAF7F0] leading-snug">
                        {feature.title}
                      </h3>
                    </div>

                    <p className="text-[0.94rem] leading-[1.66] text-[#CDE0D6]">
                      {feature.description}
                    </p>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
