import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CalendarDays, Check, Clock, Users } from 'lucide-react'
import { BATCH_SCHEDULES } from '../data/siteData'
import { EDITORIAL_EASE } from '../lib/motion'
import { EditorialReveal } from './MotionPrimitives'
import { LiquidButton } from './ui/liquid-glass-button'
import { SpotlightCard } from './ui/spotlight-card'

interface BatchScheduleExplorerProps {
  onEnquireBatch: (gradePreset: string) => void
}

export function BatchScheduleExplorer({ onEnquireBatch }: BatchScheduleExplorerProps) {
  const [selectedId, setSelectedId] = useState(BATCH_SCHEDULES[2].id)
  const [annualBilling, setAnnualBilling] = useState(false)

  const currentTrack =
    BATCH_SCHEDULES.find((item) => item.id === selectedId) ?? BATCH_SCHEDULES[0]

  const displayedFee = annualBilling
    ? currentTrack.annualMonthlyFee
    : currentTrack.monthlyFee
  const annualSavings = (currentTrack.monthlyFee - currentTrack.annualMonthlyFee) * 12

  return (
    <section
      id="batch-schedule"
      className="bg-white py-20 sm:py-24 lg:py-28 border-y border-[#EFE8DA]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header + Billing Plan Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <EditorialReveal>
            <h2 className="font-display font-semibold text-[2.25rem] sm:text-[2.85rem] lg:text-[3.1rem] leading-[1.08] tracking-[-0.025em] text-[#1A211D]">
              Batch timings &amp; weekly rhythm
            </h2>
            <p className="mt-3 text-[0.98rem] leading-[1.66] text-[#505A54] max-w-[52ch]">
              Preview your child’s exact weekly subject plan, open classroom slots, and transparent
              tuition fee before sending an enquiry.
            </p>
          </EditorialReveal>

          {/* Animated Monthly vs Annual Fee Toggle */}
          <EditorialReveal delay={0.08} className="flex items-center gap-3">
            <span
              className={`text-[0.88rem] font-semibold transition-colors ${
                !annualBilling ? 'text-[#1A211D]' : 'text-[#5E6862]'
              }`}
            >
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={annualBilling}
              aria-label="Toggle annual tuition plan savings"
              onClick={() => setAnnualBilling((prev) => !prev)}
              className="relative inline-flex h-8 w-14 items-center rounded-full bg-[#173E30] p-1 cursor-pointer"
            >
              <motion.span
                layout
                transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
                className={`h-6 w-6 rounded-full bg-[#F2B830] shadow-xs ${
                  annualBilling ? 'ml-auto' : 'mr-auto'
                }`}
              />
            </button>
            <span
              className={`text-[0.88rem] font-semibold transition-colors ${
                annualBilling ? 'text-[#1A211D]' : 'text-[#5E6862]'
              }`}
            >
              Annual{' '}
              <span className="ml-1 inline-block rounded-full bg-[#E4F3EB] px-2.5 py-0.5 text-[0.76rem] font-bold text-[#14553A]">
                Save ₹{annualSavings.toLocaleString('en-IN')}/yr
              </span>
            </span>
          </EditorialReveal>
        </div>

        {/* Grade Tab Switcher with Motion shared layoutId */}
        <div
          role="tablist"
          aria-label="Choose student grade batch schedule"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-[#F3EDE1] p-1.5 mb-8"
        >
          {BATCH_SCHEDULES.map((track) => {
            const active = track.id === selectedId
            return (
              <button
                key={track.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedId(track.id)}
                className={`relative px-5 py-2.5 text-[0.9rem] font-semibold rounded-full transition-colors duration-200 cursor-pointer ${
                  active
                    ? 'bg-[#173E30] text-[#FAF7F0]'
                    : 'text-[#48524C] hover:text-[#1A211D]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeScheduleTab"
                    transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 rounded-full bg-[#173E30]"
                  />
                )}
                <span className="relative z-10">{track.tabLabel}</span>
              </button>
            )
          })}
        </div>

        {/* Interactive Schedule + Fee Card Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTrack.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* Left: Weekly Timetable & Open Slots */}
            <SpotlightCard
              spotlightColor="rgba(23, 62, 48, 0.05)"
              className="lg:col-span-7 rounded-[26px] bg-[#FAF7F0] border border-[#EAE2D3] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E8E0D1]">
                <div>
                  <h3 className="font-display text-[1.55rem] sm:text-[1.75rem] font-semibold text-[#1A211D]">
                    {currentTrack.title}
                  </h3>
                  <p className="text-[0.88rem] font-medium text-[#505A54] mt-0.5">
                    {currentTrack.boardsLabel} · {currentTrack.mentorRatio}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E6DEC9] px-3.5 py-1.5 text-[0.82rem] font-semibold text-[#173E30]">
                  <Users className="w-3.5 h-3.5" />
                  {currentTrack.batchCap}
                </span>
              </div>

              {/* Mon-Sat Weekly Subject Rhythm */}
              <div className="mt-6">
                <p className="inline-flex items-center gap-2 text-[0.82rem] font-bold text-[#9B3A1B] mb-3.5">
                  <CalendarDays className="w-4 h-4" />
                  Weekly teaching &amp; testing plan
                </p>
                <div className="divide-y divide-[#EAE2D3]">
                  {currentTrack.weeklySchedule.map((row) => (
                    <div
                      key={row.days}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4"
                    >
                      <span className="text-[0.9rem] font-bold text-[#1A211D] shrink-0">
                        {row.days}
                      </span>
                      <span className="text-[0.92rem] text-[#505A54] sm:text-right">
                        {row.focus}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Open Time Slots */}
              <div className="mt-6 pt-5 border-t border-[#E8E0D1]">
                <p className="inline-flex items-center gap-2 text-[0.82rem] font-bold text-[#173E30] mb-3">
                  <Clock className="w-4 h-4" />
                  Available classroom slots
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentTrack.slots.map((slot) => (
                    <div
                      key={slot.label}
                      className="rounded-2xl bg-white px-4 py-3.5 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-[0.88rem] font-bold text-[#1A211D]">{slot.label}</p>
                        <p className="text-[0.82rem] text-[#505A54]">{slot.time}</p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[0.75rem] font-bold shrink-0 ${
                          slot.seatsLeft <= 2
                            ? 'bg-[#FDECE4] text-[#9B3A1B]'
                            : 'bg-[#E4F3EB] text-[#14553A]'
                        }`}
                      >
                        {slot.seatsLeft} seats left
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            {/* Right: Transparent Tuition Summary & Liquid CTA */}
            <SpotlightCard
              spotlightColor="rgba(242, 184, 48, 0.14)"
              className="lg:col-span-5 rounded-[26px] bg-[#173E30] text-[#FAF7F0] p-6 sm:p-8 justify-between"
            >
              <div>
                <p className="text-[0.84rem] font-semibold text-[#F2B830]">
                  {annualBilling ? 'Annual tuition plan (billed yearly)' : 'Standard monthly tuition'}
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <motion.span
                    key={`${currentTrack.id}-${displayedFee}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="font-display text-[2.9rem] sm:text-[3.3rem] font-semibold leading-none tracking-[-0.03em] text-[#FAF7F0]"
                  >
                    ₹{displayedFee.toLocaleString('en-IN')}
                  </motion.span>
                  <span className="text-[0.95rem] text-[#D7E6DF]">/ month</span>
                </div>
                <p className="mt-2.5 text-[0.9rem] text-[#D7E6DF]">
                  All study sheets, weekly tests, and Saturday doubt clinics included. 15% sibling
                  concession available.
                </p>

                <ul className="mt-7 space-y-3.5 pt-6 border-t border-white/[0.14]">
                  {currentTrack.included.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.94rem] text-[#EFF5F2]"
                    >
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#F2B830] text-[#173E30] shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.14]">
                <LiquidButton
                  variant="gold"
                  size="lg"
                  onClick={() => onEnquireBatch(currentTrack.gradePreset)}
                  className="w-full font-bold"
                >
                  Enquire for {currentTrack.tabLabel} batch
                </LiquidButton>
                <p className="mt-3 text-center text-[0.82rem] text-[#CFE0D7]">
                  Get exact timings &amp; meet the mentor before enrolling
                </p>
              </div>
            </SpotlightCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
