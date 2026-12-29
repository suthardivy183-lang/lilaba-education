import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Calendar, Check, CheckCircle2, Clock, MapPin, MessageCircle, Phone, Users, X } from 'lucide-react'
import { SITE_META, type ProgramItem } from '../data/siteData'
import { submitEnquiry, type EnquirySubmitResult } from '../lib/enquiryService'
import { EDITORIAL_EASE } from '../lib/motion'
import { LiquidButton } from './ui/liquid-glass-button'

interface ModalShellProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

function ModalShell({ isOpen, onClose, title, children }: ModalShellProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null
      containerRef.current?.focus()
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      previousFocusRef.current?.focus()
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#12261E]/55"
            aria-hidden="true"
          />

          <motion.div
            ref={containerRef}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            tabIndex={-1}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#FAF7F0] border border-[#E5DEC9] shadow-card-lifted focus:outline-none"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-[#EFE8DA] border border-[#E6DEC9] text-[#1A211D] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

interface EnquiryModalProps {
  isOpen: boolean
  presetGrade?: string
  onClose: () => void
}

const GRADE_OPTIONS = ['Std 1–3', 'Std 4–5', 'Std 6–8', 'Std 9–10']
const SLOT_OPTIONS = ['4:00 PM – 6:00 PM', '6:00 PM – 8:00 PM']

export function EnquiryModal({ isOpen, presetGrade, onClose }: EnquiryModalProps) {
  const [parentName, setParentName] = useState('')
  const [phone, setPhone] = useState('')
  const [pickedGrade, setPickedGrade] = useState<string | null>(null)
  const [slot, setSlot] = useState(SLOT_OPTIONS[0])
  const [note, setNote] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<EnquirySubmitResult | null>(null)

  const grade = pickedGrade ?? presetGrade ?? GRADE_OPTIONS[2]

  const handleClose = () => {
    setResult(null)
    setPickedGrade(null)
    setNote('')
    setHoneypot('')
    setError('')
    onClose()
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!parentName.trim()) {
      setError('Please enter parent or student name.')
      return
    }
    if (!/^[+\d][\d\s-]{8,14}$/.test(phone.trim())) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }
    setError('')
    setSubmitting(true)
    const submitResult = await submitEnquiry({
      name: parentName,
      phone,
      studentClass: grade,
      preferredBatch: slot,
      message: note,
      honeypot,
      source: 'Popup Enquiry Modal',
    })
    setSubmitting(false)

    if (submitResult.rateLimited) {
      setError(
        `Your previous enquiry was just saved. Please wait ${submitResult.cooldownSeconds}s before sending another.`,
      )
      return
    }

    setResult(submitResult)
  }

  return (
    <ModalShell isOpen={isOpen} onClose={handleClose} title="Admission enquiry form">
      <div className="p-7 sm:p-9">
        {result ? (
          <div className="py-4 text-center">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#E4F3EB] text-[#173E30] mb-5">
              <CheckCircle2 className="w-7 h-7" />
            </span>
            <h3 className="font-display text-[1.85rem] font-semibold text-[#1A211D]">
              Enquiry ready for {parentName}
            </h3>
            <p className="mt-3 text-[0.95rem] leading-[1.65] text-[#555F59] max-w-[44ch] mx-auto">
              {result.sheetSaved
                ? `Your ${grade} (${slot}) enquiry has been saved to our admissions sheet. Tap below to message Sir directly on WhatsApp for a quick reply.`
                : `Your ${grade} (${slot}) enquiry details are ready. Tap below to send them straight to Sir on WhatsApp (${SITE_META.phone}) for an immediate reply.`}
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={result.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 min-h-[50px] rounded-full bg-[#173E30] hover:bg-[#113025] text-[#FAF7F0] font-semibold text-[0.96rem] px-6 py-3.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                Message Sir on WhatsApp
              </a>

              <a
                href={`tel:${SITE_META.phone.replace(/\s+/g, '')}`}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-white hover:bg-[#EFE8DA] border border-[#E2D9C8] text-[#1A211D] font-semibold text-[0.94rem] px-6 py-3 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#173E30]" />
                Call Sir: {SITE_META.phone}
              </a>
            </div>

            <div className="mt-6 rounded-2xl bg-white border border-[#EAE2D3] p-4 text-left text-[0.86rem] text-[#555F59] space-y-1.5">
              <p className="font-semibold text-[#1A211D]">
                {SITE_META.brandName} · {SITE_META.mentorName} Sir
              </p>
              <p>{SITE_META.address}</p>
              <p>{SITE_META.timings}</p>
              <a
                href={SITE_META.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] py-1 font-semibold text-[#173E30] underline underline-offset-4"
              >
                <MapPin className="w-3.5 h-3.5" />
                Open location in Google Maps
              </a>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="mt-5 min-h-[44px] px-6 py-2 text-[0.9rem] font-semibold text-[#505A54] hover:text-[#1A211D] cursor-pointer"
            >
              Close window
            </button>
          </div>
        ) : (
          <div>
            <p className="text-[0.82rem] font-semibold text-[#9B3A1B] mb-2 pr-12">
              Std 1–10 Admission Enquiry · {SITE_META.brandName}
            </p>
            <h3 className="font-display text-[1.75rem] sm:text-[2.1rem] leading-tight text-[#1A211D] pr-12">
              Enquire about batches &amp; annual admission
            </h3>
            <p className="mt-2 text-[0.94rem] text-[#555F59]">
              Small mixed batches (~10 students) taught from basics in AC classrooms.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Invisible honeypot field to block automated spam bots */}
              <div aria-hidden="true" className="hidden">
                <label htmlFor="modal-company-website">Website</label>
                <input
                  id="modal-company-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[0.84rem] font-semibold text-[#1A211D] mb-1.5"
                  >
                    Parent or student name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="e.g. Priya Patel"
                    className="w-full rounded-xl bg-white border border-[#DDD4C4] px-4 py-3 text-[0.94rem] text-[#1A211D] placeholder:text-[#66706A] focus:border-[#173E30] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-[0.84rem] font-semibold text-[#1A211D] mb-1.5"
                  >
                    WhatsApp / Mobile number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl bg-white border border-[#DDD4C4] px-4 py-3 text-[0.94rem] text-[#1A211D] placeholder:text-[#66706A] focus:border-[#173E30] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block text-[0.84rem] font-semibold text-[#1A211D] mb-2">
                  Select student standard (1st – 10th)
                </span>
                <div className="flex flex-wrap gap-2">
                  {GRADE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPickedGrade(opt)}
                      className={`px-4 min-h-[42px] py-2 rounded-full text-[0.86rem] font-semibold transition-colors cursor-pointer ${
                        grade === opt
                          ? 'bg-[#173E30] text-[#FAF7F0]'
                          : 'bg-white border border-[#E3DACB] text-[#4A544E] hover:border-[#173E30]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-[0.84rem] font-semibold text-[#1A211D] mb-2">
                  Preferred daily batch timing (Mon–Sat + Sunday Test)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SLOT_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSlot(opt)}
                      className={`py-3 px-4 rounded-xl text-[0.88rem] font-semibold transition-colors cursor-pointer ${
                        slot === opt
                          ? 'bg-[#173E30] text-[#FAF7F0]'
                          : 'bg-white border border-[#E3DACB] text-[#4A544E] hover:border-[#173E30]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-note"
                  className="block text-[0.84rem] font-semibold text-[#1A211D] mb-1.5"
                >
                  Child’s basics or questions (optional)
                </label>
                <textarea
                  id="booking-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Needs help from basics in Maths/Science or annual admission details"
                  className="w-full rounded-xl bg-white border border-[#DDD4C4] px-4 py-3 text-[0.92rem] text-[#1A211D] placeholder:text-[#66706A] focus:border-[#173E30] focus:outline-none resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-[0.86rem] font-medium text-[#C24124]">
                  {error}
                </p>
              )}

              <LiquidButton
                type="submit"
                variant="forest"
                size="lg"
                disabled={submitting}
                className="w-full disabled:opacity-70"
              >
                {submitting ? 'Saving enquiry...' : 'Submit admission enquiry'}
              </LiquidButton>
            </form>
          </div>
        )}
      </div>
    </ModalShell>
  )
}

interface ProgramDetailModalProps {
  program: ProgramItem | null
  onClose: () => void
  onBookProgram: (gradeLabel: string) => void
}

export function ProgramDetailModal({
  program,
  onClose,
  onBookProgram,
}: ProgramDetailModalProps) {
  return (
    <ModalShell
      isOpen={Boolean(program)}
      onClose={onClose}
      title={program ? `${program.title} details` : 'Program details'}
    >
      {program && (
        <div>
          <div className="relative aspect-[16/8.5] overflow-hidden bg-[#EAE1D1]">
            <img
              src={program.image}
              alt={program.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-7 sm:p-8">
            <div className="flex items-center gap-2 mb-2">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: program.dotColor }}
              />
              <span className="text-[0.8rem] font-semibold text-[#505A54]">
                {program.subtitleTag}
              </span>
            </div>

            <h3 className="font-display text-[1.9rem] font-semibold text-[#1A211D]">
              {program.title}
            </h3>
            <p className="mt-2 text-[0.95rem] leading-[1.65] text-[#555F59]">
              {program.summary}
            </p>

            {/* Quick Facts Row — No rupee fee amounts */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white border border-[#ECE4D6] p-3.5">
                <Users className="w-4 h-4 text-[#173E30] mb-1.5" />
                <p className="text-[0.76rem] text-[#66706A]">Batch size</p>
                <p className="text-[0.88rem] font-bold text-[#1A211D]">~10 students</p>
              </div>
              <div className="rounded-2xl bg-white border border-[#ECE4D6] p-3.5">
                <Clock className="w-4 h-4 text-[#173E30] mb-1.5" />
                <p className="text-[0.76rem] text-[#66706A]">Daily slots</p>
                <p className="text-[0.86rem] font-bold text-[#1A211D]">4–6 &amp; 6–8 PM</p>
              </div>
              <div className="rounded-2xl bg-white border border-[#ECE4D6] p-3.5">
                <Calendar className="w-4 h-4 text-[#173E30] mb-1.5" />
                <p className="text-[0.76rem] text-[#66706A]">Fee plan</p>
                <p className="text-[0.88rem] font-bold text-[#1A211D]">Annual</p>
              </div>
            </div>

            {/* Key Areas */}
            <div className="mt-6">
              <p className="text-[0.78rem] font-bold tracking-[0.08em] uppercase text-[#5E6862] mb-2.5">
                Key Focus Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {program.subjects.map((subject) => (
                  <span
                    key={subject}
                    className="rounded-full bg-[#EFE8DA] px-3.5 py-1.5 text-[0.84rem] font-semibold text-[#1A211D]"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div className="mt-6">
              <p className="text-[0.78rem] font-bold tracking-[0.08em] uppercase text-[#5E6862] mb-2.5">
                How Lilaba Supports Your Child
              </p>
              <ul className="space-y-2.5">
                {program.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[0.92rem] text-[#35403A]">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#E4F3EB] text-[#173E30] shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <LiquidButton
                variant="forest"
                size="md"
                onClick={() => {
                  const mapToGrade =
                    program.id === 'foundation'
                      ? 'Std 1–3'
                      : program.id === 'middle-lab'
                        ? 'Std 6–8'
                        : program.id === 'board-competitions'
                          ? 'Std 9–10'
                          : 'Std 6–8'
                  onClose()
                  onBookProgram(mapToGrade)
                }}
                className="flex-1"
              >
                Enquire about this program
              </LiquidButton>
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  )
}

interface ClassTourModalProps {
  isOpen: boolean
  onClose: () => void
  onOpenBooking: () => void
}

const SESSION_FLOW = [
  {
    time: 'MONDAY – SATURDAY · 2 HRS',
    title: 'Warm basics-first mentoring in AC classrooms',
    detail:
      'Sir sits closely with ~10 mixed Std 1–10 students (4–6 PM or 6–8 PM), patiently rebuilding basics and guiding daily school homework in their Lilaba diary.',
  },
  {
    time: 'LAB, LIBRARY & COMPETITIONS',
    title: 'Hands-on science lab & reading library',
    detail:
      'Instead of rote memorization, students see concepts come alive with science lab equipment, library books, and prep for Olympiads & competitions.',
  },
  {
    time: 'EVERY SUNDAY · TEST & APP SYNC',
    title: 'Weekly test, parent app update & topper shirt badges',
    detail:
      'Sunday tests turn revision into a relaxed habit. Scores and daily attendance sync to the Student Management App, and weekly stars win pride shirt badges!',
  },
]

export function ClassTourModal({ isOpen, onClose, onOpenBooking }: ClassTourModalProps) {
  return (
    <ModalShell isOpen={isOpen} onClose={onClose} title="Inside a Lilaba Education week">
      <div className="p-7 sm:p-9">
        <p className="text-[0.82rem] font-semibold text-[#9B3A1B] mb-2 pr-12">
          Mon–Sat Classes · Sunday Test Day
        </p>
        <h3 className="font-display text-[1.8rem] sm:text-[1.9rem] leading-tight text-[#1A211D] pr-12">
          Inside a week at Lilaba Education
        </h3>

        <div className="mt-5 overflow-hidden rounded-[20px]">
          <img
            src="/images/classroom-mentor.webp"
            alt="Friendly Indian male teacher mentoring a small mixed batch of students in an AC classroom"
            decoding="async"
            className="w-full aspect-[16/9] object-cover"
          />
        </div>

        <div className="mt-6 space-y-4">
          {SESSION_FLOW.map((block) => (
            <div
              key={block.time}
              className="rounded-2xl bg-white border border-[#ECE5D8] p-4 sm:p-5"
            >
              <p className="text-[0.78rem] font-bold tracking-[0.06em] uppercase text-[#9B3A1B]">
                {block.time}
              </p>
              <h4 className="font-display text-[1.15rem] font-semibold text-[#1A211D] mt-1">
                {block.title}
              </h4>
              <p className="text-[0.9rem] leading-[1.6] text-[#555F59] mt-1">
                {block.detail}
              </p>
            </div>
          ))}
        </div>

        <LiquidButton
          variant="forest"
          size="lg"
          onClick={() => {
            onClose()
            onOpenBooking()
          }}
          className="mt-7 w-full"
        >
          Send admission enquiry
        </LiquidButton>
      </div>
    </ModalShell>
  )
}
