import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Calendar, Check, CheckCircle2, Clock, Users, X } from 'lucide-react'
import { SITE_META, type ProgramItem } from '../data/siteData'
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

const GRADE_OPTIONS = ['Std 1–5', 'Std 6–8', 'Std 9–10', 'Std 11–12', 'Olympiad Lab']
const BOARD_OPTIONS = ['CBSE', 'GSEB', 'ICSE']
const SLOT_OPTIONS = ['Morning (7:30–10 AM)', 'Afternoon (3:30–5:30 PM)', 'Evening (5:30–7:30 PM)']

export function EnquiryModal({ isOpen, presetGrade, onClose }: EnquiryModalProps) {
  const [parentName, setParentName] = useState('')
  const [phone, setPhone] = useState('')
  const [pickedGrade, setPickedGrade] = useState<string | null>(null)
  const [board, setBoard] = useState(BOARD_OPTIONS[0])
  const [slot, setSlot] = useState(SLOT_OPTIONS[1])
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const grade = pickedGrade ?? presetGrade ?? GRADE_OPTIONS[1]

  const handleClose = () => {
    setSubmitted(false)
    setPickedGrade(null)
    setNote('')
    setError('')
    onClose()
  }

  const handleSubmit = (event: FormEvent) => {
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
    setSubmitted(true)
  }

  return (
    <ModalShell isOpen={isOpen} onClose={handleClose} title="Admission enquiry form">
      <div className="p-7 sm:p-9">
        {submitted ? (
          <div className="py-6 text-center">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#E4F3EB] text-[#173E30] mb-5">
              <CheckCircle2 className="w-7 h-7" />
            </span>
            <h3 className="font-display text-[1.9rem] font-semibold text-[#1A211D]">
              Enquiry received successfully
            </h3>
            <p className="mt-3 text-[0.96rem] leading-[1.65] text-[#555F59] max-w-[42ch] mx-auto">
              Thank you, <strong className="text-[#1A211D]">{parentName}</strong>. Our mentor desk
              will call <strong className="text-[#1A211D]">{phone}</strong> within 2 hours with{' '}
              <strong>{grade} ({board})</strong> fee details and{' '}
              <strong>{slot}</strong> batch availability.
            </p>
            <div className="mt-6 rounded-2xl bg-white border border-[#EAE2D3] p-5 text-left text-[0.88rem] text-[#555F59] space-y-1.5">
              <p className="font-semibold text-[#1A211D]">{SITE_META.brandName}</p>
              <p>{SITE_META.address}</p>
              <p>{SITE_META.timings}</p>
            </div>
            <LiquidButton
              variant="forest"
              size="md"
              onClick={handleClose}
              className="mt-7 px-9"
            >
              Done
            </LiquidButton>
          </div>
        ) : (
          <div>
            <p className="text-[0.82rem] font-semibold text-[#9B3A1B] mb-2">
              Admission Enquiry · {SITE_META.brandName}
            </p>
            <h3 className="font-display text-[1.85rem] sm:text-[2.1rem] leading-tight text-[#1A211D] pr-10">
              Ask about batches, fees &amp; admissions
            </h3>
            <p className="mt-2 text-[0.94rem] text-[#555F59]">
              Fill in the details below and our academic coordinator will call you back.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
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
                    className="w-full rounded-xl bg-white border border-[#DDD4C4] px-4 py-3 text-[0.94rem] text-[#1A211D] placeholder:text-[#8E9691] focus:border-[#173E30] focus:outline-none"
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
                    placeholder="+91 98250 00000"
                    className="w-full rounded-xl bg-white border border-[#DDD4C4] px-4 py-3 text-[0.94rem] text-[#1A211D] placeholder:text-[#8E9691] focus:border-[#173E30] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block text-[0.84rem] font-semibold text-[#1A211D] mb-2">
                  Select student class
                </span>
                <div className="flex flex-wrap gap-2">
                  {GRADE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPickedGrade(opt)}
                      className={`px-4 py-2 rounded-full text-[0.86rem] font-semibold transition-colors cursor-pointer ${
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-[0.84rem] font-semibold text-[#1A211D] mb-2">
                    School board
                  </span>
                  <div className="flex gap-2">
                    {BOARD_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setBoard(opt)}
                        className={`flex-1 py-2.5 rounded-xl text-[0.86rem] font-semibold transition-colors cursor-pointer ${
                          board === opt
                            ? 'bg-[#173E30] text-[#FAF7F0]'
                            : 'bg-white border border-[#E3DACB] text-[#4A544E]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-slot"
                    className="block text-[0.84rem] font-semibold text-[#1A211D] mb-2"
                  >
                    Preferred batch slot
                  </label>
                  <select
                    id="booking-slot"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#DDD4C4] px-3.5 py-2.5 text-[0.9rem] text-[#1A211D] focus:border-[#173E30] focus:outline-none"
                  >
                    {SLOT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-note"
                  className="block text-[0.84rem] font-semibold text-[#1A211D] mb-1.5"
                >
                  Subjects or questions (optional)
                </label>
                <textarea
                  id="booking-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Need help with Maths & Science, or want weekend batch info"
                  className="w-full rounded-xl bg-white border border-[#DDD4C4] px-4 py-3 text-[0.92rem] text-[#1A211D] placeholder:text-[#8E9691] focus:border-[#173E30] focus:outline-none resize-none"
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
                className="w-full"
              >
                Submit admission enquiry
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
      title={program ? `${program.title} syllabus details` : 'Program details'}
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
              <span className="text-[0.74rem] font-bold tracking-[0.12em] uppercase text-[#5C6660]">
                {program.category}
              </span>
            </div>

            <h3 className="font-display text-[1.9rem] font-semibold text-[#1A211D]">
              {program.title}
            </h3>
            <p className="mt-2 text-[0.95rem] leading-[1.65] text-[#555F59]">
              {program.summary}
            </p>

            {/* Quick Facts Row */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white border border-[#ECE4D6] p-3.5">
                <Users className="w-4 h-4 text-[#173E30] mb-1.5" />
                <p className="text-[0.76rem] text-[#66706A]">Batch cap</p>
                <p className="text-[0.88rem] font-bold text-[#1A211D]">{program.batchSize}</p>
              </div>
              <div className="rounded-2xl bg-white border border-[#ECE4D6] p-3.5">
                <Clock className="w-4 h-4 text-[#173E30] mb-1.5" />
                <p className="text-[0.76rem] text-[#66706A]">Schedule</p>
                <p className="text-[0.88rem] font-bold text-[#1A211D]">{program.schedule}</p>
              </div>
              <div className="rounded-2xl bg-white border border-[#ECE4D6] p-3.5">
                <Calendar className="w-4 h-4 text-[#173E30] mb-1.5" />
                <p className="text-[0.76rem] text-[#66706A]">Tuition fee</p>
                <p className="text-[0.88rem] font-bold text-[#1A211D]">{program.monthlyFee}</p>
              </div>
            </div>

            {/* Subjects Covered */}
            <div className="mt-6">
              <p className="text-[0.78rem] font-bold tracking-[0.1em] uppercase text-[#5E6862] mb-2.5">
                Subjects Included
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
              <p className="text-[0.78rem] font-bold tracking-[0.1em] uppercase text-[#5E6862] mb-2.5">
                What Makes This Track Effective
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
                      ? 'Std 1–5'
                      : program.id === 'middle-school'
                        ? 'Std 6–8'
                        : program.id === 'board-excellence'
                          ? 'Std 9–10'
                          : program.id === 'senior-secondary'
                            ? 'Std 11–12'
                            : 'Olympiad Lab'
                  onClose()
                  onBookProgram(mapToGrade)
                }}
                className="flex-1"
              >
                Enquire about {program.grades}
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
    time: '00 – 30 MIN',
    title: 'Visual concept explanation',
    detail: 'Every topic begins on the whiteboard with real-life intuition and clear board examples—never rushed dictation.',
  },
  {
    time: '30 – 75 MIN',
    title: 'Guided notebook practice',
    detail: 'Students solve graded problems in class while the mentor walks desk to desk spotting step-marking mistakes early.',
  },
  {
    time: '75 – 90 MIN',
    title: 'Live doubt counter & recap',
    detail: 'A 10-minute rapid recap plus open doubt solving so homework at home feels calm and independent.',
  },
]

export function ClassTourModal({ isOpen, onClose, onOpenBooking }: ClassTourModalProps) {
  return (
    <ModalShell isOpen={isOpen} onClose={onClose} title="Inside a Lilaba Education class">
      <div className="p-7 sm:p-9">
        <p className="text-[0.82rem] font-semibold text-[#9B3A1B] mb-2">
          Inside Every 90-Minute Session
        </p>
        <h3 className="font-display text-[1.9rem] leading-tight text-[#1A211D] pr-8">
          How our daily tuition classes actually run
        </h3>

        <div className="mt-5 overflow-hidden rounded-[20px]">
          <img
            src="/images/classroom-mentor.jpg"
            alt="Small batch classroom in session at Lilaba Education"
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
