import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CheckCircle, Clock, ChevronDown, Phone, Calendar, ArrowLeft } from 'lucide-react'
import { services } from '../data/services'
import { practice } from '../data/practice'

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>()
  const service = services.find((s) => s.id === id)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  if (!service) {
    return (
      <main className="page-enter section wrap text-center">
        <h1 className="display-md text-charcoal mb-4">Service Not Found</h1>
        <p className="body-lg mb-6">We couldn't find that service. Please browse our services page.</p>
        <Link to="/services" className="btn-dark">View All Services</Link>
      </main>
    )
  }

  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img src={service.heroImg} alt={service.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 to-charcoal/50" />
        <div className="absolute inset-0 flex items-center">
          <div className="wrap">
            <Link to="/services" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft size={14} /> Back to Services
            </Link>
            <div className="text-3xl mb-2">{service.emoji}</div>
            <h1 className="display-lg text-white mb-3">{service.name}</h1>
            <p className="text-white/80 text-base max-w-lg">{service.tagline}</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-10">
              {/* About */}
              <div>
                <h2 className="display-md text-charcoal mb-4">About {service.name}</h2>
                <p className="body-lg">{service.about}</p>
              </div>

              {/* Benefits */}
              <div>
                <h2 className="font-display font-bold text-charcoal text-xl mb-5">Benefits</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.benefits.map((b) => (
                    <div key={b} className="flex items-start gap-3 bg-milk rounded-xl p-4">
                      <CheckCircle size={16} className="text-gold-dark mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-text">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process steps */}
              <div>
                <h2 className="font-display font-bold text-charcoal text-xl mb-5">The Process</h2>
                <div className="space-y-4">
                  {service.steps.map((step, i) => (
                    <div key={step.title} className="flex gap-4">
                      <div className="w-8 h-8 bg-charcoal rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <div>
                        <h3 className="font-semibold text-charcoal text-sm">{step.title}</h3>
                        <p className="text-gray-text text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              {service.faqs.length > 0 && (
                <div>
                  <h2 className="font-display font-bold text-charcoal text-xl mb-5">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-3">
                    {service.faqs.map((faq, i) => (
                      <div key={i} className="border border-gray-mid rounded-xl overflow-hidden">
                        <button
                          className="w-full text-left px-5 py-4 flex items-center justify-between gap-3 hover:bg-milk transition-colors"
                          onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        >
                          <span className="font-semibold text-charcoal text-sm">{faq.q}</span>
                          <ChevronDown size={16} className={`text-gold-dark transition-transform flex-shrink-0 ${openFaq === i ? 'rotate-180' : ''}`} />
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-64' : 'max-h-0'}`}>
                          <div className="px-5 pb-4 text-sm text-gray-text leading-relaxed border-t border-gray-mid pt-3">
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-5">
              {/* Quick info */}
              <div className="bg-milk rounded-2xl p-6">
                <h3 className="font-display font-bold text-charcoal mb-4">Treatment at a Glance</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-gray-text">
                    <Clock size={14} className="text-gold-dark flex-shrink-0" />
                    <span><strong className="text-charcoal">Duration:</strong> {service.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-text">
                    <span className="text-base">{service.emoji}</span>
                    <span><strong className="text-charcoal">Pricing:</strong> {service.price}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-text">
                    <span>🏷️</span>
                    <span className="capitalize"><strong className="text-charcoal">Category:</strong> {service.category}</span>
                  </div>
                </div>
              </div>

              {/* Book CTA */}
              <div className="bg-charcoal rounded-2xl p-6 text-white">
                <h3 className="font-display font-bold mb-2 text-base">Ready to Book?</h3>
                <p className="text-white/70 text-sm mb-4 leading-relaxed">
                  Schedule your {service.name.toLowerCase()} appointment with one of our
                  experienced dentists today.
                </p>
                <Link to="/contact" className="btn-gold w-full justify-center mb-3">
                  <Calendar size={15} /> Book Appointment
                </Link>
                <a href={`tel:${practice.contact.phoneRaw}`} className="btn-white w-full justify-center text-xs">
                  <Phone size={14} /> {practice.contact.phone}
                </a>
              </div>

              {/* Other services */}
              <div className="bg-white rounded-2xl p-5 border border-gray-mid">
                <h3 className="font-display font-bold text-charcoal text-sm mb-3">Other Services</h3>
                <div className="space-y-2">
                  {services.filter((s) => s.id !== service.id).slice(0, 5).map((s) => (
                    <Link key={s.id} to={`/services/${s.id}`} className="flex items-center gap-2 text-sm text-gray-text hover:text-charcoal transition-colors">
                      <span>{s.emoji}</span> {s.name}
                    </Link>
                  ))}
                  <Link to="/services" className="text-gold-dark text-xs font-semibold hover:text-charcoal transition-colors">
                    View all services →
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}
