import { motion } from 'motion/react'
import { Star } from 'lucide-react'
import { PARENT_REVIEWS, SITE_META } from '../data/siteData'
import { EDITORIAL_EASE } from '../lib/motion'
import { EditorialReveal } from './MotionPrimitives'

export function ReviewsGrid() {
  return (
    <section id="reviews" className="bg-[#FAF7F0] pt-4 pb-20 sm:pb-24 lg:pb-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Split Header + Rating Pill */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-11">
          <EditorialReveal>
            <h2 className="font-display font-semibold text-[2.3rem] sm:text-[2.95rem] leading-[1.08] tracking-[-0.025em] text-[#1A211D] max-w-[21ch]">
              Loved in living rooms across the city
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.1}>
            <div className="inline-flex items-center gap-3 rounded-full bg-white border border-[#EAE2D3] px-5 py-3 shadow-card-warm">
              <div className="flex items-center gap-0.5 text-[#E5A71D]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-[0.9rem] font-semibold text-[#1A211D]">
                {SITE_META.ratingScore} from {SITE_META.reviewsCount}
              </span>
            </div>
          </EditorialReveal>
        </div>

        {/* 3x2 Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PARENT_REVIEWS.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.48, delay: idx * 0.05, ease: EDITORIAL_EASE }}
              className="bg-white rounded-[22px] border border-[#EDE6D8] p-7 shadow-card-warm flex flex-col justify-between"
            >
              <div>
                <div
                  className="flex items-center gap-1 mb-4"
                  aria-label="Rated 5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      style={{ color: review.starColor }}
                      className="w-4 h-4 fill-current"
                    />
                  ))}
                </div>
                <p className="text-[0.96rem] leading-[1.68] text-[#28312C]">
                  {review.quote}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F1EBE0]">
                <p className="text-[0.94rem] font-bold text-[#1A211D]">{review.author}</p>
                <p className="text-[0.84rem] text-[#5F6963] mt-0.5">{review.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
