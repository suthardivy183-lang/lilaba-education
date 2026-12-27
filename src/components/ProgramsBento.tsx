import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { PROGRAMS, type ProgramItem } from '../data/siteData'
import { EDITORIAL_EASE } from '../lib/motion'
import { EditorialReveal } from './MotionPrimitives'

interface ProgramsBentoProps {
  onSelectProgram: (program: ProgramItem) => void
}

const FILTER_TABS = ['All Highlights', 'Academics', 'Campus & Growth'] as const
type FilterTab = (typeof FILTER_TABS)[number]

export function ProgramsBento({ onSelectProgram }: ProgramsBentoProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('All Highlights')

  const filteredPrograms =
    activeTab === 'All Highlights'
      ? PROGRAMS
      : PROGRAMS.filter((program) => program.categoryGroup === activeTab)

  const featuredTop = filteredPrograms.slice(0, 2)
  const secondaryBottom = filteredPrograms.slice(2)

  return (
    <section id="programs" className="py-20 sm:py-24 lg:py-28 bg-[#FAF7F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Split Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <EditorialReveal>
            <h2 className="font-display font-semibold text-[2.3rem] sm:text-[2.95rem] lg:text-[3.25rem] leading-[1.06] tracking-[-0.025em] text-[#1A211D]">
              Five worlds, one confident student
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="lg:max-w-[38ch]">
            <p className="text-[0.98rem] leading-[1.65] text-[#555F59]">
              Mixed Std 1–10 batches built around strong basics, hands-on science lab discovery,
              competition prep, and joyful campus days.
            </p>
          </EditorialReveal>
        </div>

        {/* Interactive Filter Tabs with Motion shared layoutId pill */}
        <EditorialReveal delay={0.12} className="mb-9">
          <div
            role="tablist"
            aria-label="Filter Lilaba Education programs and campus life"
            className="flex flex-wrap sm:inline-flex items-center gap-1.5 rounded-[20px] sm:rounded-full bg-[#EFE9DC] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab)}
                  className={`relative flex-1 sm:flex-none px-4 sm:px-5 min-h-[44px] py-2.5 text-[0.88rem] font-semibold rounded-[15px] sm:rounded-full transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#173E30] text-[#FAF7F0]'
                      : 'text-[#48524C] hover:text-[#1A211D]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeProgramFilter"
                      transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-[15px] sm:rounded-full bg-[#173E30]"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{tab}</span>
                </button>
              )
            })}
          </div>
        </EditorialReveal>

        {/* Row 1: Two Wide Featured Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {featuredTop.map((program, idx) => (
            <ProgramCard
              key={program.id}
              program={program}
              large
              delay={idx * 0.08}
              onSelect={onSelectProgram}
            />
          ))}
        </div>

        {/* Row 2: Three Balanced Cards */}
        {secondaryBottom.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {secondaryBottom.map((program, idx) => (
              <ProgramCard
                key={program.id}
                program={program}
                delay={0.1 + idx * 0.08}
                onSelect={onSelectProgram}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

interface ProgramCardProps {
  program: ProgramItem
  large?: boolean
  delay?: number
  onSelect: (program: ProgramItem) => void
}

function ProgramCard({ program, large = false, delay = 0, onSelect }: ProgramCardProps) {
  return (
    <motion.article
      layout
      initial={{ y: 18 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.52, delay, ease: EDITORIAL_EASE }}
      onClick={() => onSelect(program)}
      className="group bg-white rounded-[24px] overflow-hidden border border-[#EDE6D8] shadow-card-warm hover:shadow-card-lifted transition-shadow duration-300 flex flex-col cursor-pointer"
    >
      <div
        className={`relative overflow-hidden bg-[#EFE8DA] ${
          large ? 'aspect-[16/9.2]' : 'aspect-[16/10.5]'
        }`}
      >
        <img
          src={program.image}
          alt={program.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.045]"
        />
        <div className="absolute top-4 right-4 rounded-full bg-[#FAF7F0]/95 px-3.5 py-1.5 text-[0.76rem] font-semibold text-[#173E30]">
          {program.badgeLabel}
        </div>
      </div>

      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2.5">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: program.dotColor }}
            aria-hidden="true"
          />
          <span className="text-[0.8rem] font-semibold text-[#505A54]">
            {program.subtitleTag}
          </span>
        </div>

        <h3 className="font-display text-[1.45rem] sm:text-[1.58rem] font-semibold tracking-[-0.02em] text-[#1A211D] leading-snug">
          {program.title}
        </h3>

        <p className="mt-2.5 text-[0.94rem] leading-[1.62] text-[#555F59] max-w-[50ch] flex-1">
          {program.summary}
        </p>

        <div className="mt-6 pt-3 border-t border-[#F2ECE0] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onSelect(program)
            }}
            className="inline-flex items-center gap-2 min-h-[44px] py-2 -my-1 text-[0.92rem] font-semibold text-[#173E30] group-hover:text-[#0F2A20] transition-colors cursor-pointer"
          >
            Explore details
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
          <span className="text-[0.82rem] font-semibold text-[#5E6862]">Std 1–10</span>
        </div>
      </div>
    </motion.article>
  )
}
