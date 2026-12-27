import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, SITE_META } from '../data/siteData'
import { BrandLogoMark } from './EditorialIcons'
import { LiquidButton } from './ui/liquid-glass-button'
import { EDITORIAL_EASE } from '../lib/motion'

interface NavbarProps {
  onOpenBooking: (presetProgram?: string) => void
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#FAF7F0]/95 border-b border-[#E8E1D3]'
          : 'bg-[#FAF7F0]/80 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-[76px] flex items-center justify-between gap-6">
        <a
          href="#"
          className="inline-flex items-center gap-3 min-h-[44px] py-1 group focus-visible:rounded-lg"
          aria-label={`${SITE_META.brandName} — ${SITE_META.motto}`}
        >
          <BrandLogoMark className="w-11 h-11 transition-transform duration-300 group-hover:scale-105" />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[1.18rem] sm:text-[1.24rem] font-semibold tracking-[-0.02em] text-[#1A211D]">
              {SITE_META.brandName}
            </span>
            <span className="text-[0.72rem] font-semibold tracking-[0.04em] text-[#505A54]">
              {SITE_META.motto}
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[0.95rem] font-medium text-[#46514B] hover:text-[#173E30] transition-colors duration-200 py-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${SITE_META.phone.replace(/\s+/g, '')}`}
            className="text-[0.92rem] font-semibold text-[#1A211D] hover:text-[#173E30] px-4 py-2.5 rounded-full transition-colors duration-200"
          >
            Call centre
          </a>
          <LiquidButton
            variant="forest"
            size="sm"
            onClick={() => onOpenBooking()}
            className="px-6"
          >
            Enquire now
          </LiquidButton>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E5DEC9] bg-white text-[#1A211D] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="md:hidden overflow-hidden bg-[#FAF7F0] border-b border-[#E8E1D3]"
          >
            <nav aria-label="Mobile navigation" className="px-6 py-6 flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-[1.05rem] font-medium text-[#1A211D] border-b border-[#EFE8DA] last:border-b-0"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <LiquidButton
                  variant="forest"
                  size="md"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenBooking()
                  }}
                  className="w-full"
                >
                  Admission enquiry
                </LiquidButton>
                <a
                  href={`tel:${SITE_META.phone.replace(/\s+/g, '')}`}
                  className="w-full rounded-full bg-white border border-[#E5DEC9] text-[#1A211D] font-semibold py-3.5 px-6 text-center"
                >
                  Call {SITE_META.phone}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
