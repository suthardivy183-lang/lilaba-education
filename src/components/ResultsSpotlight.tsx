import { Award } from 'lucide-react'
import { IMPACT_METRICS, TOPPER_HIGHLIGHTS } from '../data/siteData'
import { EditorialReveal } from './MotionPrimitives'
import { AnimatedCounter } from './ui/animated-counter'
import { Marquee } from './ui/marquee'

export function ResultsSpotlight() {
  return (
    <section id="results" className="bg-[#FAF7F0] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Animated Metrics Strip */}
        <EditorialReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {IMPACT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[22px] bg-white border border-[#EDE6D8] p-6 sm:p-7 shadow-card-warm"
              >
                <p className="font-display text-[2.2rem] sm:text-[2.75rem] font-semibold leading-none tracking-[-0.03em] text-[#173E30]">
                  <AnimatedCounter
                    to={metric.to}
                    decimals={metric.decimals}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </p>
                <p className="mt-2.5 text-[0.95rem] font-bold text-[#1A211D]">
                  {metric.label}
                </p>
                <p className="mt-1 text-[0.84rem] leading-snug text-[#505A54]">
                  {metric.note}
                </p>
              </div>
            ))}
          </div>
        </EditorialReveal>

        {/* Infinite Topper Results Marquee */}
        <div className="mt-10">
          <div className="flex items-center justify-between gap-4 mb-4">
            <p className="inline-flex items-center gap-2 text-[0.88rem] font-semibold text-[#1A211D]">
              <Award className="w-4 h-4 text-[#9B3A1B]" />
              Recent Board &amp; Olympiad Highlights
            </p>
            <p className="text-[0.82rem] text-[#505A54] hidden sm:block">
              Hover to pause ticker
            </p>
          </div>

          <Marquee durationSeconds={32} pauseOnHover>
            {TOPPER_HIGHLIGHTS.map((student) => (
              <div
                key={student.name}
                className="flex items-center gap-3.5 rounded-full bg-white border border-[#EAE2D3] pl-2.5 pr-5 py-2 shadow-xs shrink-0"
              >
                <span
                  style={{
                    backgroundColor: student.badgeBg,
                    color: student.badgeText,
                  }}
                  className="rounded-full px-3 py-1 text-[0.8rem] font-bold"
                >
                  {student.score}
                </span>
                <div className="leading-tight">
                  <p className="text-[0.88rem] font-bold text-[#1A211D]">{student.name}</p>
                  <p className="text-[0.78rem] text-[#505A54]">{student.detail}</p>
                </div>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  )
}
