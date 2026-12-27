import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Award,
  Backpack,
  BookOpen,
  CalendarDays,
  Check,
  Clock,
  FolderOpen,
  Smartphone,
  Users,
} from 'lucide-react'
import {
  BATCH_SLOTS,
  STUDENT_APP_FEATURES,
  WEEKLY_RHYTHM,
  WELCOME_KIT_ITEMS,
  type WelcomeKitItem,
} from '../data/siteData'
import { EDITORIAL_EASE } from '../lib/motion'
import { EditorialReveal } from './MotionPrimitives'
import { LiquidButton } from './ui/liquid-glass-button'
import { SpotlightCard } from './ui/spotlight-card'

interface BatchScheduleExplorerProps {
  onEnquireBatch: (presetSlot?: string) => void
}

const EXPLORER_TABS = [
  { id: 'timings', label: 'Batches & Sunday Test' },
  { id: 'kit', label: 'Admission Welcome Kit' },
  { id: 'app', label: 'Digital Student App' },
] as const

type ExplorerTabId = (typeof EXPLORER_TABS)[number]['id']

const KIT_ICONS: Record<WelcomeKitItem['id'], typeof BookOpen> = {
  diary: BookOpen,
  file: FolderOpen,
  bag: Backpack,
  app: Smartphone,
  badge: Award,
}

export function BatchScheduleExplorer({ onEnquireBatch }: BatchScheduleExplorerProps) {
  const [activeTab, setActiveTab] = useState<ExplorerTabId>('timings')

  return (
    <section
      id="batch-schedule"
      className="bg-white py-20 sm:py-24 lg:py-28 border-y border-[#EFE8DA]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <EditorialReveal>
            <h2 className="font-display font-semibold text-[2.25rem] sm:text-[2.85rem] lg:text-[3.1rem] leading-[1.08] tracking-[-0.025em] text-[#1A211D]">
              Batches, Welcome Kit &amp; Parent App
            </h2>
            <p className="mt-3 text-[0.98rem] leading-[1.66] text-[#505A54] max-w-[54ch]">
              Two focused evening batches for Std 1–10 (~10 students each), full student kit upon
              admission, and our digital platform keeping parents updated every day.
            </p>
          </EditorialReveal>
        </div>

        {/* Motion Shared layoutId Tabs — clean segmented control on mobile, pill bar on desktop */}
        <div
          role="tablist"
          aria-label="Explore batch timings, welcome kit, and digital parent app"
          className="grid grid-cols-1 sm:inline-flex sm:flex-wrap items-center gap-1.5 rounded-[20px] sm:rounded-full bg-[#F3EDE1] p-1.5 mb-8"
        >
          {EXPLORER_TABS.map((tab) => {
            const active = tab.id === activeTab
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative w-full sm:w-auto px-5 min-h-[44px] py-2.5 text-[0.9rem] font-semibold rounded-[15px] sm:rounded-full transition-colors duration-200 cursor-pointer text-center ${
                  active
                    ? 'bg-[#173E30] text-[#FAF7F0]'
                    : 'text-[#48524C] hover:text-[#1A211D]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeLilabaExplorerTab"
                    transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 rounded-[15px] sm:rounded-full bg-[#173E30]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Interactive Split Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Interactive Tab Content */}
          <SpotlightCard
            spotlightColor="rgba(23, 62, 48, 0.05)"
            className="lg:col-span-7 rounded-[26px] bg-[#FAF7F0] border border-[#EAE2D3] p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              {activeTab === 'timings' && (
                <motion.div
                  key="timings"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E8E0D1]">
                    <div>
                      <h3 className="font-display text-[1.55rem] sm:text-[1.72rem] font-semibold text-[#1A211D]">
                        Mixed Batches · 1st to 10th Standard
                      </h3>
                      <p className="text-[0.88rem] font-medium text-[#505A54] mt-0.5">
                        One dedicated male mentor · Taught from basics in AC classrooms
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E6DEC9] px-3.5 py-1.5 text-[0.82rem] font-semibold text-[#173E30]">
                      <Users className="w-3.5 h-3.5" />
                      ~10 students / batch
                    </span>
                  </div>

                  {/* Two Daily Batch Slots */}
                  <div className="mt-6">
                    <p className="inline-flex items-center gap-2 text-[0.82rem] font-bold text-[#173E30] mb-3.5">
                      <Clock className="w-4 h-4" />
                      Choose your daily batch timing (Monday to Saturday)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {BATCH_SLOTS.map((slot) => (
                        <div
                          key={slot.id}
                          className="rounded-2xl bg-white p-5 flex flex-col justify-between gap-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[0.82rem] font-semibold text-[#505A54]">
                              {slot.name}
                            </span>
                            <span className="rounded-full bg-[#E4F3EB] px-2.5 py-0.5 text-[0.74rem] font-bold text-[#14553A]">
                              {slot.studentsPerBatch}
                            </span>
                          </div>
                          <p className="font-display text-[1.45rem] font-semibold text-[#173E30]">
                            {slot.time}
                          </p>
                          <p className="text-[0.84rem] text-[#505A54]">{slot.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Weekly Mon-Sat + Sunday Test Rhythm */}
                  <div className="mt-6 pt-5 border-t border-[#E8E0D1]">
                    <p className="inline-flex items-center gap-2 text-[0.82rem] font-bold text-[#9B3A1B] mb-3">
                      <CalendarDays className="w-4 h-4" />
                      Monday–Saturday Classes &amp; Sunday Test Day
                    </p>
                    <div className="divide-y divide-[#EAE2D3]">
                      {WEEKLY_RHYTHM.map((row) => (
                        <div
                          key={row.days}
                          className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                        >
                          <span className="text-[0.9rem] font-bold text-[#1A211D] shrink-0">
                            {row.days}
                          </span>
                          <span className="text-[0.9rem] text-[#505A54] sm:text-right">
                            {row.focus}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'kit' && (
                <motion.div
                  key="kit"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                >
                  <div className="pb-5 border-b border-[#E8E0D1]">
                    <h3 className="font-display text-[1.55rem] sm:text-[1.72rem] font-semibold text-[#1A211D]">
                      What Every Student Gets After Admission
                    </h3>
                    <p className="text-[0.88rem] font-medium text-[#505A54] mt-0.5">
                      Thoughtful everyday study gear + recognition that keeps kids excited to learn
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {WELCOME_KIT_ITEMS.map((item) => {
                      const Icon = KIT_ICONS[item.id]
                      return (
                        <div
                          key={item.id}
                          className={`rounded-2xl bg-white p-5 ${
                            item.id === 'badge' ? 'sm:col-span-2' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span className="inline-flex items-center gap-2.5 font-display text-[1.12rem] font-semibold text-[#1A211D]">
                              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#E4F3EB] text-[#173E30]">
                                <Icon className="w-4 h-4" />
                              </span>
                              {item.title}
                            </span>
                            <span className="rounded-full bg-[#F3EDE1] px-2.5 py-0.5 text-[0.74rem] font-bold text-[#173E30] shrink-0">
                              {item.tag}
                            </span>
                          </div>
                          <p className="text-[0.88rem] leading-[1.6] text-[#505A54]">
                            {item.description}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </motion.div>
              )}

              {activeTab === 'app' && (
                <motion.div
                  key="app"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E8E0D1]">
                    <div>
                      <h3 className="font-display text-[1.55rem] sm:text-[1.72rem] font-semibold text-[#1A211D]">
                        Lilaba Student Management App
                      </h3>
                      <p className="text-[0.88rem] font-medium text-[#505A54] mt-0.5">
                        Real-time digital platform connecting Sir and parents every single week
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4F3EB] px-3.5 py-1.5 text-[0.8rem] font-bold text-[#14553A]">
                      <Smartphone className="w-3.5 h-3.5" />
                      Parent + Student Access
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {STUDENT_APP_FEATURES.map((feat) => (
                      <div key={feat.title} className="rounded-2xl bg-white p-5">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <h4 className="font-display text-[1.12rem] font-semibold text-[#1A211D]">
                            {feat.title}
                          </h4>
                          <span className="rounded-full bg-[#FDF3D7] px-2.5 py-0.5 text-[0.74rem] font-bold text-[#7A5404] shrink-0">
                            {feat.sampleMetric}
                          </span>
                        </div>
                        <p className="text-[0.88rem] leading-[1.6] text-[#505A54]">
                          {feat.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </SpotlightCard>

          {/* Right: Annual Admission Summary (ZERO fee numbers displayed!) */}
          <SpotlightCard
            spotlightColor="rgba(242, 184, 48, 0.14)"
            className="lg:col-span-5 rounded-[26px] bg-[#173E30] text-[#FAF7F0] p-6 sm:p-8 justify-between"
          >
            <div>
              <p className="text-[0.84rem] font-semibold text-[#F2B830]">
                Annual Admission Plan · Std 1 to 10
              </p>
              <h3 className="mt-2 font-display text-[2.1rem] sm:text-[2.4rem] font-semibold leading-[1.12] tracking-[-0.025em] text-[#FAF7F0]">
                One annual plan, everything included
              </h3>
              <p className="mt-3 text-[0.93rem] leading-[1.64] text-[#DDEAE3]">
                Fees are paid annually with complete clarity shared when you visit the centre or
                send an admission enquiry — no hidden test or kit charges.
              </p>

              <ul className="mt-7 space-y-3.5 pt-6 border-t border-white/[0.14]">
                {[
                  'Mon–Sat AC classroom mentoring + Sunday weekly tests',
                  'Lilaba bag, homework diary & personal study file',
                  'Dedicated Student Management App for parent tracking',
                  'In-house science lab, library & competition prep',
                  'Topper shirt badges, Sports Day & all celebrations',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[0.92rem] text-[#EFF5F2]"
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
                onClick={() => onEnquireBatch()}
                className="w-full font-bold"
              >
                Enquire for admission &amp; annual fee
              </LiquidButton>
              <p className="mt-3 text-center text-[0.82rem] text-[#D7E6DF]">
                4:00–6:00 PM &amp; 6:00–8:00 PM slots · Meet Sir in person
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}
