import { ExternalLink, Star } from 'lucide-react'
import { testimonials, practice } from '../data/practice'

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={14} fill={i <= rating ? '#d4a017' : '#e9ecef'} stroke="none" />
      ))}
    </div>
  )
}

export default function ReviewsPage() {
  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-gradient-to-br from-charcoal to-charcoal-dark text-white py-20 md:py-28">
        <div className="wrap text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/10 text-gold mb-5">
            Patient Reviews
          </span>
          <h1 className="display-lg text-white mb-5">What Our Patients Say</h1>

          {/* Google rating */}
          <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-4 mt-2">
            <div className="text-center">
              <div className="font-display font-bold text-white text-4xl">{practice.google.rating}</div>
              <div className="flex mt-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={16} fill="#d4a017" stroke="none" />
                ))}
              </div>
            </div>
            <div className="text-left">
              <div className="text-white/70 text-sm">Based on</div>
              <div className="text-white font-semibold">{practice.google.reviews}+ Google Reviews</div>
              <a
                href={practice.google.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold text-xs hover:text-gold-light flex items-center gap-1 mt-1"
              >
                View on Google <ExternalLink size={11} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="bg-yellow-50 border-b border-yellow-200 py-3">
        <div className="wrap">
          <p className="text-yellow-800 text-xs text-center">
            ⚠️ <strong>Practice Note:</strong> All reviews shown are placeholders. Real patient testimonials should be added with patient consent. Remove all PLACEHOLDER text before publishing.
          </p>
        </div>
      </div>

      {/* Reviews grid */}
      <section className="section bg-gray-light">
        <div className="wrap">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white rounded-2xl p-6 shadow-card">
                <StarRow rating={t.rating} />
                <p className="text-gray-text text-sm leading-relaxed mt-3 mb-5 italic">
                  "{t.text}"
                </p>
                <div className="border-t border-gray-mid pt-4 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-charcoal text-sm">{t.name}</div>
                    <div className="text-xs text-gray-dark mt-0.5">{t.location}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gold-dark font-medium">{t.treatment}</div>
                    <div className="text-xs text-gray-dark mt-0.5">{t.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leave a review CTA */}
      <section className="section bg-charcoal text-white">
        <div className="wrap text-center">
          <h2 className="display-md text-white mb-5">Share Your Experience</h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto">
            Had a great experience at TD Family Dentistry? We'd love to hear about it!
            Your review helps other families in Katy find quality dental care.
          </p>
          <a
            href={practice.google.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex"
          >
            Leave a Google Review
            <ExternalLink size={15} />
          </a>
        </div>
      </section>
    </main>
  )
}
