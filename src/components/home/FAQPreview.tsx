import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { ChevronDown, ArrowRight } from 'lucide-react'
import { faqs } from '../../data/practice'

export default function FAQPreview() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const preview = faqs.slice(0, 6)

  return (
    <section className="section bg-milk" ref={ref}>
      <div className="wrap">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left column */}
          <div
            className={`lg:col-span-2 transition-all duration-700 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <span className="tag-dark mb-4">FAQ</span>
            <h2 className="display-md text-charcoal mb-4">
              Frequently Asked Questions
            </h2>
            <p className="body-lg mb-6">
              Have a question about our practice, services, or what to expect? We've got you
              covered. Find quick answers below.
            </p>
            <Link to="/faqs" className="btn-dark">
              See All FAQs
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Right column — accordion */}
          <div
            className={`lg:col-span-3 space-y-3 transition-all duration-700 delay-200 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            {preview.map((faq, i) => (
              <div
                key={faq.id}
                className="bg-white rounded-xl shadow-card overflow-hidden"
              >
                <button
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-3 hover:bg-milk transition-colors"
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  aria-expanded={openIdx === i}
                >
                  <span className="font-semibold text-charcoal text-sm leading-snug pr-2">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`flex-shrink-0 text-gold-dark transition-transform duration-300 ${
                      openIdx === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIdx === i ? 'max-h-64' : 'max-h-0'
                  }`}
                >
                  <div className="px-5 pb-5 text-sm text-gray-text leading-relaxed border-t border-gray-mid pt-3">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
