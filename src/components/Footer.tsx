import { Clock, MapPin, Phone } from 'lucide-react'
import { FOOTER_COLUMNS, SITE_META } from '../data/siteData'
import { BrandLogoMark } from './EditorialIcons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-[#FAF7F0] border-t border-[#E8E1D3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#" className="inline-flex items-center gap-3.5">
              <BrandLogoMark className="w-13 h-13" />
              <span className="flex flex-col leading-tight">
                <span className="font-display text-[1.28rem] font-semibold tracking-[-0.02em] text-[#1A211D]">
                  {SITE_META.brandName}
                </span>
                <span className="text-[0.76rem] font-semibold tracking-[0.04em] text-[#505A54] mt-0.5">
                  {SITE_META.motto}
                </span>
              </span>
            </a>
            <p className="mt-4 text-[0.92rem] leading-[1.66] text-[#555F59] max-w-[34ch]">
              {SITE_META.tagline}
            </p>
            <div className="mt-5 space-y-2 text-[0.86rem] text-[#555F59]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#173E30] shrink-0 mt-0.5" />
                <span>{SITE_META.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#173E30] shrink-0" />
                <span>{SITE_META.timings}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#173E30] shrink-0" />
                <a
                  href={`tel:${SITE_META.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#173E30] font-medium"
                >
                  {SITE_META.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[0.74rem] font-bold tracking-[0.14em] uppercase text-[#1A211D] mb-4">
              Programs
            </h3>
            <ul className="space-y-3">
              {FOOTER_COLUMNS.programs.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[0.92rem] text-[#555F59] hover:text-[#173E30] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-[0.74rem] font-bold tracking-[0.14em] uppercase text-[#1A211D] mb-4">
              Institute
            </h3>
            <ul className="space-y-3">
              {FOOTER_COLUMNS.institute.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[0.92rem] text-[#555F59] hover:text-[#173E30] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-[0.74rem] font-bold tracking-[0.14em] uppercase text-[#1A211D] mb-4">
              Admissions &amp; Support
            </h3>
            <ul className="space-y-3">
              {FOOTER_COLUMNS.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[0.92rem] text-[#555F59] hover:text-[#173E30] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#EAE2D3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[0.84rem] text-[#66706A]">
          <p>© {CURRENT_YEAR} {SITE_META.brandName}. Built for curious learners.</p>
          <div className="flex items-center gap-6">
            <a href="#faq" className="hover:text-[#173E30] transition-colors">
              Fee Policy
            </a>
            <a href="#why-lilaba" className="hover:text-[#173E30] transition-colors">
              Student Safety
            </a>
            <a href="#enroll" className="hover:text-[#173E30] transition-colors">
              Admissions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
