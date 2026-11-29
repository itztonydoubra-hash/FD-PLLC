import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { ArrowRight } from 'lucide-react'
import { services, serviceCategories } from '../data/services'

function ServiceCard({ service, delay }: { service: (typeof services)[0]; delay: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <div
      ref={ref}
      className={`card overflow-hidden group transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="relative h-44 overflow-hidden">
        <img src={service.img} alt={service.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
        {service.popular && (
          <div className="absolute top-3 right-3 bg-gold text-white text-xs font-bold px-2.5 py-1 rounded-full">
            Popular
          </div>
        )}
        <span className="absolute bottom-3 left-3 text-2xl">{service.emoji}</span>
        <span className="absolute bottom-3 right-3 text-xs bg-white/20 text-white px-2 py-0.5 rounded-full capitalize">
          {service.category}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-display font-bold text-charcoal text-base mb-2">{service.name}</h3>
        <p className="text-gray-text text-sm leading-relaxed mb-4 line-clamp-3">{service.summary}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-dark">⏱ {service.duration}</span>
          <Link to={`/services/${service.id}`} className="inline-flex items-center gap-1 text-gold-dark font-semibold text-sm hover:text-charcoal transition-colors group/link">
            Learn More <ArrowRight size={13} className="group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = activeCategory === 'all'
    ? services
    : services.filter((s) => s.category === activeCategory)

  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-gradient-to-br from-charcoal to-charcoal-dark text-white py-20 md:py-28">
        <div className="wrap text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/10 text-gold mb-5">
            Services
          </span>
          <h1 className="display-lg text-white mb-5">Our Dental Services</h1>
          <p className="text-white/70 text-base max-w-2xl mx-auto">
            Comprehensive family and cosmetic dental care under one roof. From preventive
            cleanings to dental implants, veneers, and emergency care.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <div className="bg-white border-b border-gray-mid sticky top-16 z-30">
        <div className="wrap py-4 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-charcoal text-white shadow-warm'
                    : 'bg-gray-light text-gray-text hover:bg-milk hover:text-charcoal'
                }`}
              >
                {cat.label}
                <span className="ml-1.5 text-xs opacity-60">
                  ({cat.id === 'all' ? services.length : services.filter((s) => s.category === cat.id).length})
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Services grid */}
      <section className="section bg-gray-light">
        <div className="wrap">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-text">No services found in this category.</div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((service, i) => (
                <ServiceCard key={service.id} service={service} delay={i * 60} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-charcoal text-white">
        <div className="wrap text-center">
          <h2 className="display-md text-white mb-5">Not Sure Which Treatment You Need?</h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto">
            Book a comprehensive consultation and our dentists will assess your needs and
            recommend the best treatment plan for you.
          </p>
          <Link to="/contact" className="btn-gold">Book a Consultation</Link>
        </div>
      </section>
    </main>
  )
}
