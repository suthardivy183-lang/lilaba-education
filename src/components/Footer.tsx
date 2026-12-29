import { Clock, ExternalLink, Mail, MapPin, Phone, UserCheck } from 'lucide-react'
import { FOOTER_COLUMNS, SITE_META } from '../data/siteData'
import { BrandLogoMark } from './EditorialIcons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-[#FAF7F0] border-t border-[#E8E1D3]">
      {/* Visit Campus & Interactive Google Map Strip */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-10">
        <div className="rounded-[26px] bg-white border border-[#EAE2D3] p-6 sm:p-8 shadow-card-warm grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-5">
            <p className="text-[0.82rem] font-semibold text-[#9B3A1B] mb-2">
              Visit Our Campus · {SITE_META.locationShort}
            </p>
            <h2 className="font-display text-[1.75rem] sm:text-[2.05rem] font-semibold leading-tight tracking-[-0.02em] text-[#1A211D]">
              Meet {SITE_META.mentorName} Sir in person
            </h2>
            <p className="mt-3 text-[0.94rem] leading-[1.64] text-[#505A54] max-w-[42ch]">
              Drop by with your child to see our AC classrooms, science lab, and student library
              before choosing the 4–6 PM or 6–8 PM batch.
            </p>
            <div className="mt-5 space-y-2 text-[0.88rem] text-[#46514B]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#173E30] shrink-0 mt-0.5" />
                <span>{SITE_META.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <UserCheck className="w-4 h-4 text-[#173E30] shrink-0" />
                <span>Faculty: {SITE_META.mentorName} Sir</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#173E30] shrink-0" />
                <span>{SITE_META.timings}</span>
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE_META.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] rounded-full bg-[#173E30] hover:bg-[#113025] text-[#FAF7F0] text-[0.88rem] font-semibold px-5 py-2.5 transition-colors"
              >
                <MapPin className="w-4 h-4" />
                Get Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={`tel:${SITE_META.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 min-h-[44px] rounded-full bg-[#FAF7F0] hover:bg-[#EFE8DA] border border-[#E5DEC9] text-[#1A211D] text-[0.88rem] font-semibold px-5 py-2.5 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#173E30]" />
                {SITE_META.phone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 overflow-hidden rounded-[20px] border border-[#E8E0D1] bg-[#EFE8DA] h-[250px] sm:h-[290px]">
            <iframe
              title="Lilaba Education Yogi Chowk Surat Google Map"
              src={SITE_META.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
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
            <p className="mt-4 text-[0.92rem] leading-[1.66] text-[#555F59] max-w-[36ch]">
              {SITE_META.tagline}
            </p>
            <div className="mt-5 space-y-2 text-[0.86rem] text-[#555F59]">
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#173E30] shrink-0" />
                <a
                  href={`tel:${SITE_META.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#173E30] font-medium"
                >
                  {SITE_META.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#173E30] shrink-0" />
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="hover:text-[#173E30] font-medium"
                >
                  {SITE_META.email}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#173E30] shrink-0 mt-0.5" />
                <a
                  href={SITE_META.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#173E30] underline decoration-[#173E30]/35 underline-offset-4"
                >
                  {SITE_META.address}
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
              <li>
                <a
                  href={SITE_META.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.92rem] font-medium text-[#173E30] hover:underline"
                >
                  Open Google Maps ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#EAE2D3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[0.84rem] text-[#66706A]">
          <p>
            © {CURRENT_YEAR} {SITE_META.brandName} · Guided by {SITE_META.mentorName} Sir ·{' '}
            {SITE_META.locationShort}
          </p>
          <div className="flex items-center gap-6">
            <a href="#faq" className="hover:text-[#173E30] transition-colors">
              Annual Plan
            </a>
            <a href="#why-lilaba" className="hover:text-[#173E30] transition-colors">
              Campus Facilities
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
