import { Link } from 'react-router-dom'
import { CheckCircle, CreditCard, Phone, AlertTriangle } from 'lucide-react'
import { practice } from '../data/practice'
import { services } from '../data/services'

const paymentMethods = [
  'Visa & Mastercard',
  'American Express',
  'Cash',
  'CareCredit',
  'Most PPO Insurance',
  'HSA/FSA Cards',
]

export default function PricingPage() {
  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-gradient-to-br from-charcoal to-charcoal-dark text-white py-20 md:py-28">
        <div className="wrap text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/10 text-gold mb-5">
            Pricing
          </span>
          <h1 className="display-lg text-white mb-5">Transparent Pricing & Insurance</h1>
          <p className="text-white/70 text-base max-w-2xl mx-auto">
            We believe everyone deserves access to quality dental care. We work with most PPO
            insurance plans and offer flexible financing options to make treatment affordable.
          </p>
        </div>
      </section>

      {/* Disclaimer banner */}
      <div className="bg-yellow-50 border-b border-yellow-200 py-3">
        <div className="wrap flex items-start gap-2">
          <AlertTriangle size={16} className="text-yellow-600 mt-0.5 flex-shrink-0" />
          <p className="text-yellow-800 text-xs">
            <strong>Pricing Disclaimer:</strong> All prices shown are placeholders and must be updated by TD Family Dentistry, PLLC with current, accurate fees. Actual treatment costs depend on individual clinical needs. Always confirm pricing with the practice before proceeding with treatment.
          </p>
        </div>
      </div>

      {/* Insurance section */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <span className="tag-dark mb-4">Insurance</span>
              <h2 className="display-md text-charcoal mb-5">We Work With Your Insurance</h2>
              <p className="body-lg mb-5">
                We accept most PPO dental insurance plans. Our team will verify your coverage
                and benefits before your appointment so you know exactly what to expect.
              </p>
              <div className="bg-milk rounded-2xl p-6 mb-5">
                <h3 className="font-display font-bold text-charcoal text-sm mb-3">Accepted Plans Include:</h3>
                <ul className="space-y-2">
                  {practice.insurance.plans.map((plan) => (
                    <li key={plan} className="flex items-center gap-2 text-sm text-gray-text">
                      <CheckCircle size={14} className="text-gold-dark flex-shrink-0" />
                      {plan}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-gray-dark italic">
                Don't see your plan listed? Call us at {practice.contact.phone} — we may still be able to help.
              </p>
            </div>

            {/* Financing */}
            <div>
              <span className="tag-gold mb-4">Financing</span>
              <h2 className="display-md text-charcoal mb-5">Flexible Financing Options</h2>

              <div className="bg-gold-pale rounded-2xl p-6 border border-gold/20 mb-5">
                <div className="flex items-start gap-3">
                  <CreditCard size={24} className="text-gold-dark mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-display font-bold text-charcoal text-base mb-2">CareCredit</h3>
                    <p className="text-gray-text text-sm leading-relaxed mb-3">
                      CareCredit is a healthcare credit card that lets you split treatment costs into
                      manageable monthly payments — with promotional 0% interest periods available on
                      qualifying purchases.
                    </p>
                    <ul className="space-y-1.5">
                      {['Apply in minutes', '0% interest promotions available', 'No annual fee', 'Use for all family members'].map((f) => (
                        <li key={f} className="flex items-center gap-2 text-xs text-gray-text">
                          <CheckCircle size={12} className="text-gold-dark" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-gray-mid">
                <h3 className="font-display font-bold text-charcoal text-sm mb-3">We Accept</h3>
                <div className="grid grid-cols-2 gap-2">
                  {paymentMethods.map((m) => (
                    <div key={m} className="flex items-center gap-2 text-xs text-gray-text">
                      <CheckCircle size={12} className="text-gold-dark" /> {m}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing table */}
      <section className="section bg-gray-light">
        <div className="wrap">
          <div className="text-center mb-10">
            <span className="tag-dark mb-4">Pricing Guide</span>
            <h2 className="display-md text-charcoal mb-3">Treatment Pricing</h2>
            <p className="text-gray-text text-sm max-w-xl mx-auto">
              All prices are placeholders. Contact us for a personalised quote based on your specific needs.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-2xl p-5 shadow-card">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{service.emoji}</span>
                  <h3 className="font-display font-bold text-charcoal text-sm">{service.name}</h3>
                </div>
                <div className="text-gold-dark font-semibold text-sm mb-1">{service.price}</div>
                <div className="text-xs text-gray-dark">⏱ {service.duration}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-xs text-gray-dark italic mb-4">
              * Prices are estimates only. Insurance coverage, clinical complexity, and individual needs affect final cost. Consult with our team for an accurate quote.
            </p>
            <Link to="/contact" className="btn-dark">Get a Personalised Quote</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-charcoal text-white">
        <div className="wrap text-center">
          <h2 className="display-md text-white mb-5">Questions About Costs or Insurance?</h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto">
            Our friendly team is happy to help verify your insurance benefits and discuss
            payment options before you book.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-gold">Contact Us</Link>
            <a href={`tel:${practice.contact.phoneRaw}`} className="btn-white">
              <Phone size={16} /> {practice.contact.phone}
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
