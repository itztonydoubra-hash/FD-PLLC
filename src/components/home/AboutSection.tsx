import { Link } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { practice } from '../../data/practice'

export default function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section className="section bg-white" ref={ref}>
      <div className="wrap">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <div
            className={`relative transition-all duration-700 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-card-lg">
              <img
                src="https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&q=80"
                alt="TD Family Dentistry practice interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-5 bg-gold text-white rounded-2xl p-5 shadow-gold text-center">
              <div className="font-display font-bold text-2xl leading-none">25+</div>
              <div className="text-xs font-semibold mt-1 opacity-90">Years Combined<br />Experience</div>
            </div>
          </div>

          {/* Text side */}
          <div
            className={`transition-all duration-700 delay-200 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <span className="tag-gold mb-4">About Our Practice</span>
            <h2 className="display-md text-charcoal mb-4">
              Our Mission: Uncompromising Excellence in Dentistry
            </h2>
            <p className="body-lg mb-6">
              At TD Family Dentistry, PLLC, we believe every patient deserves world-class dental
              care delivered with genuine compassion. Located in Katy, TX, we serve families
              throughout Cinco Ranch, Sugar Land, Richmond, and beyond.
            </p>

            <div className="bg-milk rounded-2xl p-5 mb-6 border-l-4 border-gold">
              <p className="text-charcoal font-semibold text-sm italic leading-relaxed">
                "{practice.mission.split('.')[0]}."
              </p>
            </div>

            <h3 className="font-display font-bold text-charcoal mb-3 text-base">
              Our Commitments to You
            </h3>
            <ul className="space-y-2.5 mb-7">
              {practice.commitments.map((c) => (
                <li key={c} className="flex items-start gap-3 text-sm text-gray-text">
                  <CheckCircle size={16} className="text-gold-dark mt-0.5 flex-shrink-0" />
                  {c}
                </li>
              ))}
            </ul>

            <Link to="/about" className="btn-dark">
              Learn More About Us
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
