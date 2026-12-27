import { useState, type FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { SITE_META } from '../data/siteData'
import { BrandLogoMark } from './EditorialIcons'
import { EditorialReveal } from './MotionPrimitives'
import { LiquidButton } from './ui/liquid-glass-button'

const CLASS_OPTIONS = [
  'Std 1 – 3 (Primary Basics)',
  'Std 4 – 5 (Upper Primary)',
  'Std 6 – 8 (Middle School + Lab)',
  'Std 9 – 10 (Boards & Competitions)',
]

const BATCH_SLOT_OPTIONS = ['4:00 PM – 6:00 PM', '6:00 PM – 8:00 PM']

export function EnrollmentBanner() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [studentClass, setStudentClass] = useState(CLASS_OPTIONS[2])
  const [preferredSlot, setPreferredSlot] = useState(BATCH_SLOT_OPTIONS[0])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()

    if (!name.trim()) {
      setError('Please enter parent or student name.')
      return
    }
    if (!/^[+\d][\d\s-]{8,14}$/.test(phone.trim())) {
      setError('Please enter a valid 10-digit mobile or WhatsApp number.')
      return
    }

    setError('')
    setSubmitted(true)
  }

  return (
    <section id="enroll" className="bg-[#FAF7F0] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <EditorialReveal>
          <div className="cta-forest-surface relative overflow-hidden rounded-[30px] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-18 text-[#FAF7F0] shadow-card-lifted">
            <svg
              aria-hidden="true"
              viewBox="0 0 240 240"
              fill="none"
              className="pointer-events-none absolute -top-16 -left-16 w-56 h-56 text-[#F2B830]/15"
            >
              <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="120" cy="120" r="76" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 240 240"
              fill="none"
              className="pointer-events-none absolute -bottom-20 -right-14 w-64 h-64 text-[#F2B830]/15"
            >
              <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="120" cy="120" r="72" stroke="currentColor" strokeWidth="1.5" />
            </svg>

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Narrative Column */}
              <div className="lg:col-span-5 text-left">
                <div className="inline-flex items-center gap-3 mb-5">
                  <BrandLogoMark className="w-12 h-12" />
                  <div className="leading-tight">
                    <p className="font-display text-[1.05rem] font-semibold text-[#FAF7F0]">
                      {SITE_META.brandName}
                    </p>
                    <p className="text-[0.76rem] font-semibold text-[#F2B830]">
                      {SITE_META.motto}
                    </p>
                  </div>
                </div>
                <h2 className="font-display font-semibold text-[2.2rem] sm:text-[2.8rem] lg:text-[3.05rem] leading-[1.08] tracking-[-0.025em] text-[#FAF7F0]">
                  Admission enquiry for Std 1 to 10
                </h2>
                <p className="mt-4 text-[0.98rem] leading-[1.68] text-[#E6EFEA] max-w-[40ch]">
                  Share your child’s standard and preferred slot (4–6 PM or 6–8 PM). Sir will call
                  you back to share annual fee details and invite you to visit our AC classroom,
                  science lab, and library.
                </p>
                <div className="mt-7 space-y-2 text-[0.9rem] text-[#E6EFEA]">
                  <p>
                    <span className="font-semibold text-[#F2B830]">Batches:</span> 4:00–6:00 PM
                    &amp; 6:00–8:00 PM (~10 students)
                  </p>
                  <p>
                    <span className="font-semibold text-[#F2B830]">Schedule:</span> Mon–Sat Classes
                    · Sunday Weekly Test
                  </p>
                  <p>
                    <span className="font-semibold text-[#F2B830]">Phone:</span> {SITE_META.phone}
                  </p>
                </div>
              </div>

              {/* Right Inline Enquiry Form */}
              <div className="lg:col-span-7 lg:pl-6 lg:border-l lg:border-white/[0.14]">
                {submitted ? (
                  <div role="status" className="py-4 text-left">
                    <CheckCircle2 className="w-9 h-9 text-[#F2B830] mb-4" />
                    <h3 className="font-display text-[1.65rem] font-semibold text-[#FAF7F0]">
                      Enquiry submitted for {name}
                    </h3>
                    <p className="mt-2.5 text-[0.95rem] leading-[1.65] text-[#E6EFEA] max-w-[46ch]">
                      We have received your enquiry for <strong>{studentClass}</strong> (
                      <strong>{preferredSlot}</strong>). Sir will contact you on{' '}
                      <strong>{phone}</strong> shortly with annual fee details and a campus visit
                      time.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setName('')
                        setPhone('')
                        setMessage('')
                      }}
                      className="mt-6 rounded-full bg-white/[0.14] hover:bg-white/[0.22] text-[#FAF7F0] text-[0.88rem] font-semibold px-5 py-2.5 transition-colors cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="block text-[0.84rem] font-semibold text-[#FAF7F0] mb-1.5"
                        >
                          Parent or student name
                        </label>
                        <input
                          id="enquiry-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value)
                            if (error) setError('')
                          }}
                          placeholder="e.g. Priya Patel"
                          className="w-full rounded-xl bg-[#102E23] border border-white/[0.2] px-4 py-3 text-[0.94rem] text-[#FAF7F0] placeholder:text-[#CFE0D7] focus:border-[#F2B830] focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="block text-[0.84rem] font-semibold text-[#FAF7F0] mb-1.5"
                        >
                          WhatsApp / Mobile number
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value)
                            if (error) setError('')
                          }}
                          placeholder="+91 98250 00000"
                          className="w-full rounded-xl bg-[#102E23] border border-white/[0.2] px-4 py-3 text-[0.94rem] text-[#FAF7F0] placeholder:text-[#CFE0D7] focus:border-[#F2B830] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="enquiry-class"
                          className="block text-[0.84rem] font-semibold text-[#FAF7F0] mb-1.5"
                        >
                          Student standard (1st – 10th)
                        </label>
                        <select
                          id="enquiry-class"
                          value={studentClass}
                          onChange={(e) => setStudentClass(e.target.value)}
                          className="w-full rounded-xl bg-[#102E23] border border-white/[0.2] px-4 py-3 text-[0.94rem] text-[#FAF7F0] focus:border-[#F2B830] focus:outline-none"
                        >
                          {CLASS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#102E23] text-[#FAF7F0]">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <span className="block text-[0.84rem] font-semibold text-[#FAF7F0] mb-1.5">
                          Preferred batch slot
                        </span>
                        <div className="flex gap-2">
                          {BATCH_SLOT_OPTIONS.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setPreferredSlot(opt)}
                              className={`flex-1 py-3 px-2 rounded-xl text-[0.84rem] font-semibold transition-colors cursor-pointer ${
                                preferredSlot === opt
                                  ? 'bg-[#F2B830] text-[#173E30]'
                                  : 'bg-[#102E23] border border-white/[0.2] text-[#FAF7F0] hover:bg-[#14392B]'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-message"
                        className="block text-[0.84rem] font-semibold text-[#FAF7F0] mb-1.5"
                      >
                        Child’s current basics or questions (optional)
                      </label>
                      <textarea
                        id="enquiry-message"
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="e.g. Wants help from Maths basics and annual admission details"
                        className="w-full rounded-xl bg-[#102E23] border border-white/[0.2] px-4 py-3 text-[0.94rem] text-[#FAF7F0] placeholder:text-[#CFE0D7] focus:border-[#F2B830] focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-[0.86rem] font-medium text-[#FFD39A]">
                        {error}
                      </p>
                    )}

                    <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-[0.84rem] text-[#E6EFEA]">
                        Annual fee plan · Welcome kit &amp; parent app included
                      </p>
                      <LiquidButton
                        type="submit"
                        variant="gold"
                        size="md"
                        className="font-bold px-8 shrink-0"
                      >
                        Submit enquiry
                      </LiquidButton>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  )
}
