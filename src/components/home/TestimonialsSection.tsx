import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { testimonials, practice } from '../../data/practice'

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={14}
          fill={i <= rating ? '#d4a017' : '#e9ecef'}
          stroke="none"
        />
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  const featured = testimonials[current]
  const preview = testimonials.slice(0, 3)

  return (
    <section className="section bg-white" ref={ref}>
      <div className="wrap">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="tag-dark mb-4">Patient Reviews</span>
          <h2 className="display-lg text-charcoal mb-4">What Our Patients Say</h2>

          {/* Google rating badge */}
          <div className="inline-flex items-center gap-3 bg-milk rounded-2xl px-6 py-3">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={18} fill="#d4a017" stroke="none" />
              ))}
            </div>
            <span className="font-display font-bold text-charcoal text-xl">
              {practice.google.rating}
            </span>
            <span className="text-gray-text text-sm">
              from {practice.google.reviews}+ Google Reviews
            </span>
          </div>

          {practice.google.rating && (
            <p className="text-xs text-gray-dark mt-3 italic">
              * Reviews shown are placeholders — real patient reviews pending with consent
            </p>
          )}
        </div>

        {/* Featured testimonial carousel */}
        <div
          className={`bg-gradient-to-br from-charcoal to-charcoal-dark rounded-3xl p-8 md:p-12 mb-10 relative transition-all duration-700 delay-200 ${
            inView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="text-6xl text-gold/30 font-display absolute top-6 left-8 leading-none select-none">
            "
          </div>
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <StarRow rating={featured.rating} />
            <p className="text-white/90 text-lg leading-relaxed mt-4 mb-6 italic">
              {featured.text}
            </p>
            <div className="font-display font-bold text-white">{featured.name}</div>
            <div className="text-gold text-sm mt-1">
              {featured.location} · {featured.treatment}
            </div>
          </div>

          {/* Carousel controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    i === current ? 'bg-gold w-5' : 'bg-white/30'
                  }`}
                  aria-label={`Review ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              aria-label="Next review"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* 3-card preview grid */}
        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {preview.map((t, i) => (
            <div
              key={t.id}
              className={`card p-6 transition-all duration-700 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${300 + i * 100}ms` }}
            >
              <StarRow rating={t.rating} />
              <p className="text-gray-text text-sm leading-relaxed mt-3 mb-4 italic line-clamp-4">
                {t.text}
              </p>
              <div className="font-semibold text-charcoal text-sm">{t.name}</div>
              <div className="text-xs text-gray-dark mt-0.5">{t.location}</div>
            </div>
          ))}
        </div>

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/reviews" className="btn-dark">
            Read All Reviews
          </Link>
          <a
            href={practice.google.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2"
          >
            Leave a Google Review
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
