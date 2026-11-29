import { Link } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { Phone, Calendar, MessageSquare } from 'lucide-react'
import { practice } from '../../data/practice'

const steps = [
  {
    num: '01',
    title: 'Choose a Time',
    desc: 'Book online or call us — we have flexible hours including Saturday appointments.',
  },
  {
    num: '02',
    title: 'Meet Our Team',
    desc: "We'll review your dental history and discuss your goals in a relaxed, friendly environment.",
  },
  {
    num: '03',
    title: 'Start Your Journey',
    desc: 'Receive a personalised treatment plan and begin your path to excellent oral health.',
  },
]

export default function BookingCTA() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section className="section bg-gradient-to-br from-charcoal via-charcoal-dark to-charcoal-dark" ref={ref}>
      <div className="wrap">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/10 text-gold mb-4">
            Ready to Get Started?
          </span>
          <h2 className="display-lg text-white mb-4">
            Book Your Appointment Today
          </h2>
          <p className="text-white/70 text-base max-w-xl mx-auto">
            Joining the TD Family Dentistry family is easy. New patients are always welcome — same-day
            emergency appointments available.
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`text-center transition-all duration-700 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-14 h-14 bg-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="font-display font-bold text-gold text-xl">{step.num}</span>
              </div>
              <h3 className="font-display font-bold text-white text-base mb-2">{step.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-400 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Link to="/contact" className="btn-gold w-full sm:w-auto justify-center">
            <Calendar size={16} />
            Book Online
          </Link>
          <a
            href={`tel:${practice.contact.phoneRaw}`}
            className="btn-white w-full sm:w-auto justify-center"
          >
            <Phone size={16} />
            Call {practice.contact.phone}
          </a>
          <a
            href={`sms:${practice.contact.sms}`}
            className="inline-flex items-center justify-center gap-2 font-semibold text-sm border-2 border-white/30 text-white px-7 py-3.5 rounded-lg hover:border-white hover:bg-white/10 transition-all duration-300 w-full sm:w-auto"
          >
            <MessageSquare size={16} />
            Text Us
          </a>
        </div>

        {/* Address note */}
        <p className="text-white/40 text-xs text-center mt-8">
          📍 22167 Westheimer Pkwy Ste 110, Katy, TX 77450 · Mon–Fri & Sat by appointment
        </p>
      </div>
    </section>
  )
}
