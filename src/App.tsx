import { Component, useCallback, useState, type ErrorInfo, type ReactNode } from 'react'
import { MotionConfig } from 'motion/react'
import { BatchScheduleExplorer } from './components/BatchScheduleExplorer'
import { EnrollmentBanner } from './components/EnrollmentBanner'
import { FaqSection } from './components/FaqSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import {
  ClassTourModal,
  EnquiryModal,
  ProgramDetailModal,
} from './components/InteractiveModals'
import { MentorShowcase } from './components/MentorShowcase'
import { Navbar } from './components/Navbar'
import { ProgramsBento } from './components/ProgramsBento'
import { ResultsSpotlight } from './components/ResultsSpotlight'
import { ReviewsGrid } from './components/ReviewsGrid'
import { RoutineAndStories } from './components/RoutineAndStories'
import { FloatingQuickDock, ScrollProgressBar } from './components/ui/floating-dock'
import { LiquidGlassFilterDefs } from './components/ui/liquid-glass-button'
import type { ProgramItem } from './data/siteData'

interface ErrorBoundaryState {
  hasError: boolean
}

class PageErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Lilaba Education UI boundary caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F0] flex flex-col items-center justify-center p-8 text-center">
          <h1 className="font-display text-3xl text-[#1A211D]">Something paused unexpectedly</h1>
          <p className="mt-3 text-[#555F59] max-w-md">
            Please reload the page to continue exploring Lilaba Education classes.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-[#173E30] text-[#FAF7F0] px-6 py-3 font-semibold"
          >
            Reload page
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingPresetGrade, setBookingPresetGrade] = useState<string | undefined>(undefined)
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null)
  const [tourOpen, setTourOpen] = useState(false)

  const openBooking = useCallback((presetGrade?: string) => {
    setBookingPresetGrade(presetGrade)
    setBookingOpen(true)
  }, [])

  const closeBooking = useCallback(() => {
    setBookingOpen(false)
  }, [])

  return (
    <PageErrorBoundary>
      <MotionConfig reducedMotion="user">
        <LiquidGlassFilterDefs />
        <ScrollProgressBar />
        <div className="min-h-screen bg-[#FAF7F0] text-[#1A211D]">
          <a
            href="#main-content"
            className="fixed top-4 left-4 z-50 rounded-full bg-[#173E30] px-5 py-2.5 text-[0.9rem] font-semibold text-[#FAF7F0] -translate-y-24 focus:translate-y-0 transition-transform duration-200"
          >
            Skip to main content
          </a>

          <Navbar onOpenBooking={openBooking} />

          <main id="main-content">
            <HeroSection
              onOpenBooking={openBooking}
              onOpenTour={() => setTourOpen(true)}
            />
            <ProgramsBento onSelectProgram={setSelectedProgram} />
            <MentorShowcase />
            <BatchScheduleExplorer onEnquireBatch={openBooking} />
            <RoutineAndStories />
            <ResultsSpotlight />
            <ReviewsGrid />
            <FaqSection onOpenBooking={() => openBooking()} />
            <EnrollmentBanner />
          </main>

          <Footer />

          <FloatingQuickDock
            onOpenEnquiry={() => openBooking()}
            hidden={bookingOpen || Boolean(selectedProgram) || tourOpen}
          />

          <EnquiryModal
            isOpen={bookingOpen}
            presetGrade={bookingPresetGrade}
            onClose={closeBooking}
          />
          <ProgramDetailModal
            program={selectedProgram}
            onClose={() => setSelectedProgram(null)}
            onBookProgram={(gradeLabel) => openBooking(gradeLabel)}
          />
          <ClassTourModal
            isOpen={tourOpen}
            onClose={() => setTourOpen(false)}
            onOpenBooking={() => openBooking()}
          />
        </div>
      </MotionConfig>
    </PageErrorBoundary>
  )
}
