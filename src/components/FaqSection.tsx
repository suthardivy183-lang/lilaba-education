import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Minus, Plus } from 'lucide-react'
import { FAQ_ITEMS } from '../data/siteData'
import { EDITORIAL_EASE } from '../lib/motion'
import { EditorialReveal } from './MotionPrimitives'

interface FaqSectionProps {
  onOpenBooking: () => void
}

export function FaqSection({ onOpenBooking }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id)

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? '' : id))
  }

  return (
    <section id="faq" className="bg-white py-20 sm:py-24 lg:py-28 border-t border-[#EFE8DA]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Heading Column */}
          <EditorialReveal className="lg:col-span-4 lg:sticky lg:top-28">
            <h2 className="font-display font-semibold text-[2.25rem] sm:text-[2.85rem] leading-[1.08] tracking-[-0.025em] text-[#1A211D]">
              Everything you were about to ask
            </h2>
            <p className="mt-4 text-[0.96rem] leading-[1.66] text-[#505A54] max-w-[34ch]">
              Still unsure whether 4–6 PM or 6–8 PM fits your child best? Speak with Devendrabhai
              Suthar Sir directly and visit our Yogi Chowk campus.
            </p>
            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-5 inline-flex items-center gap-2 min-h-[44px] py-2 text-[0.95rem] font-semibold text-[#173E30] hover:text-[#0F2A20] group cursor-pointer"
            >
              Talk to Devendrabhai Sir
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </EditorialReveal>

          {/* Right Accessible Motion Accordion */}
          <div className="lg:col-span-8 divide-y divide-[#ECE5D8] border-y border-[#ECE5D8]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id
              return (
                <div key={item.id} className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="w-full flex items-center justify-between gap-5 text-left py-1 cursor-pointer group"
                  >
                    <span className="font-display text-[1.16rem] sm:text-[1.28rem] font-semibold tracking-[-0.015em] text-[#1A211D] group-hover:text-[#173E30] transition-colors">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#173E30] text-[#FAF7F0]'
                          : 'bg-[#F5EFE3] text-[#1A211D] group-hover:bg-[#EAE1D0]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3.5 pb-1 pr-10 text-[0.96rem] leading-[1.7] text-[#505A54] max-w-[58ch]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
