import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { FEATURED_STORIES, ROUTINE_STEPS } from '../data/siteData'
import { EDITORIAL_EASE } from '../lib/motion'
import { EditorialReveal } from './MotionPrimitives'
import { SpotlightCard } from './ui/spotlight-card'

export function RoutineAndStories() {
  const [storyIndex, setStoryIndex] = useState(0)
  const activeStory = FEATURED_STORIES[storyIndex]

  const showPrev = () =>
    setStoryIndex((i) => (i === 0 ? FEATURED_STORIES.length - 1 : i - 1))
  const showNext = () =>
    setStoryIndex((i) => (i === FEATURED_STORIES.length - 1 ? 0 : i + 1))

  return (
    <section id="how-it-works" className="bg-[#FAF7F0] py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <EditorialReveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h2 className="font-display font-semibold text-[2.3rem] sm:text-[2.9rem] lg:text-[3.15rem] leading-[1.08] tracking-[-0.025em] text-[#1A211D]">
            A study routine students actually look forward to
          </h2>
          <p className="mt-4 text-[1rem] leading-[1.65] text-[#505A54] max-w-[48ch] mx-auto">
            Four clear steps from your first diagnostic visit to confident weekly exams.
          </p>
        </EditorialReveal>

        {/* 4-Step Routine Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {ROUTINE_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EDITORIAL_EASE }}
            >
              <SpotlightCard
                spotlightColor="rgba(23, 62, 48, 0.055)"
                className="h-full bg-white rounded-[22px] border border-[#EDE6D8] p-7 shadow-card-warm"
              >
                <span
                  style={{ backgroundColor: step.badgeBg, color: step.badgeText }}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-[12px] text-[0.9rem] font-bold mb-6"
                >
                  {step.number}
                </span>
                <h3 className="font-display text-[1.24rem] font-semibold tracking-[-0.015em] text-[#1A211D]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[0.92rem] leading-[1.64] text-[#555F59]">
                  {step.description}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Warm Sand Featured Parent Story Spotlight */}
        <div id="stories" className="mt-16 sm:mt-20">
          <EditorialReveal>
            <div className="bg-[#EFE6D7] rounded-[30px] p-6 sm:p-10 lg:p-12 relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStory.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  {/* Photo + Floating White Metric Chip */}
                  <div className="lg:col-span-5 relative">
                    <div className="overflow-hidden rounded-[22px] bg-[#E3D7C5]">
                      <img
                        src={activeStory.image}
                        alt={activeStory.imageAlt}
                        loading="lazy"
                        className="w-full aspect-[4/3] object-cover"
                      />
                    </div>
                    <div className="sm:absolute sm:-bottom-4 sm:left-5 mt-4 sm:mt-0 inline-block rounded-[16px] bg-white px-5 py-3.5 shadow-card-lifted border border-[#ECE4D6]">
                      <p className="font-display text-[1.45rem] font-semibold text-[#173E30] leading-none">
                        {activeStory.metricValue}
                      </p>
                      <p className="text-[0.8rem] font-medium text-[#5A645E] mt-1">
                        {activeStory.metricLabel}
                      </p>
                    </div>
                  </div>

                  {/* Pull-Quote Column */}
                  <div className="lg:col-span-7 lg:pl-2">
                    <p className="text-[0.84rem] font-semibold text-[#96381B] mb-3">
                      {activeStory.eyebrow}
                    </p>
                    <blockquote className="font-display text-[1.48rem] sm:text-[1.85rem] lg:text-[2rem] leading-[1.32] tracking-[-0.02em] text-[#1A211D]">
                      {activeStory.quote}
                    </blockquote>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span
                          aria-hidden="true"
                          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#173E30] text-[#FAF7F0] text-[0.82rem] font-bold"
                        >
                          {activeStory.avatarInitials}
                        </span>
                        <div>
                          <p className="text-[0.96rem] font-bold text-[#1A211D]">
                            {activeStory.author}
                          </p>
                          <p className="text-[0.85rem] text-[#5B645F]">{activeStory.role}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[0.82rem] font-semibold text-[#5E6862] mr-1">
                          {storyIndex + 1} / {FEATURED_STORIES.length}
                        </span>
                        <button
                          type="button"
                          onClick={showPrev}
                          aria-label="Previous student story"
                          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-[#173E30] text-[#1A211D] hover:text-[#FAF7F0] border border-[#E2D8C7] transition-colors duration-200 cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={showNext}
                          aria-label="Next student story"
                          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-[#173E30] text-[#1A211D] hover:text-[#FAF7F0] border border-[#E2D8C7] transition-colors duration-200 cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  )
}
