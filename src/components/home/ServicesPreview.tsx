import { Link } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { ArrowRight } from 'lucide-react'
import { services } from '../../data/services'

const featured = services.filter((s) => s.popular).concat(
  services.filter((s) => !s.popular).slice(0, 3)
).slice(0, 6)

export default function ServicesPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section bg-milk" ref={ref}>
      <div className="wrap">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="tag-dark mb-4">Our Services</span>
          <h2 className="display-lg text-charcoal mb-4">
            Comprehensive Dental Care Under One Roof
          </h2>
          <p className="body-lg max-w-2xl mx-auto">
            From routine cleanings to complex implants and cosmetic smile makeovers — we provide
            the full spectrum of dental services for your entire family.
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((service, i) => (
            <div
              key={service.id}
              className={`card overflow-hidden group transition-all duration-700 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={service.img}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                {service.popular && (
                  <div className="absolute top-3 right-3 bg-gold text-white text-xs font-bold px-2.5 py-1 rounded-full">
                    Popular
                  </div>
                )}
                <div className="absolute bottom-3 left-3 text-2xl">{service.emoji}</div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-display font-bold text-charcoal text-base mb-2">
                  {service.name}
                </h3>
                <p className="text-gray-text text-sm leading-relaxed mb-4">
                  {service.summary}
                </p>
                <Link
                  to={`/services/${service.id}`}
                  className="inline-flex items-center gap-1.5 text-gold-dark font-semibold text-sm hover:text-charcoal transition-colors group/link"
                >
                  Learn More
                  <ArrowRight
                    size={14}
                    className="group-hover/link:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View all button */}
        <div
          className={`text-center mt-10 transition-all duration-700 delay-500 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Link to="/services" className="btn-dark">
            View All Services
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
