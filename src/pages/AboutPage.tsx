import { Link } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { CheckCircle, Shield, Award, Heart, ArrowRight } from 'lucide-react'
import { practice } from '../data/practice'

const values = [
  { icon: Heart, title: 'Compassionate Care', desc: 'We treat every patient like family — with empathy, patience, and genuine concern for your wellbeing.' },
  { icon: Award, title: 'Clinical Excellence', desc: 'Our dentists pursue ongoing education to stay at the forefront of modern dental techniques and technology.' },
  { icon: Shield, title: 'Ethical Practice', desc: 'We only recommend treatment you truly need, and always explain your options clearly and honestly.' },
  { icon: CheckCircle, title: 'Community Focus', desc: 'We are proud members of the Katy, TX community, committed to improving the oral health of local families.' },
]

function HeroSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <section className="bg-gradient-to-br from-charcoal to-charcoal-dark text-white py-20 md:py-28" ref={ref}>
      <div className={`wrap text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/10 text-gold mb-5">
          About Us
        </span>
        <h1 className="display-lg text-white mb-5">About TD Family Dentistry, PLLC</h1>
        <p className="text-white/70 text-base max-w-2xl mx-auto leading-relaxed">
          A family-centred dental practice in Katy, TX committed to uncompromising excellence,
          lasting relationships, and outstanding care for every patient.
        </p>
      </div>
    </section>
  )
}

function MissionSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <section className="section bg-white" ref={ref}>
      <div className="wrap">
        <div className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <span className="tag-dark mb-4">Our Mission</span>
            <h2 className="display-md text-charcoal mb-5">Working Together Towards Excellence</h2>
            <p className="body-lg mb-6">{practice.mission}</p>
            <ul className="space-y-3 mb-8">
              {practice.commitments.map((c) => (
                <li key={c} className="flex items-start gap-3 text-sm text-gray-text">
                  <CheckCircle size={16} className="text-gold-dark mt-0.5 flex-shrink-0" />
                  {c}
                </li>
              ))}
            </ul>
            <Link to="/team" className="btn-dark">Meet Our Team <ArrowRight size={16} /></Link>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-card-lg aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&q=80"
              alt="TD Family Dentistry practice"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function ValuesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <section className="section bg-milk" ref={ref}>
      <div className="wrap">
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="tag-dark mb-4">Our Values</span>
          <h2 className="display-md text-charcoal">The Principles That Guide Our Practice</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div
              key={v.title}
              className={`bg-white rounded-2xl p-6 shadow-card hover:shadow-card-lg hover:-translate-y-1 transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-11 h-11 bg-milk rounded-xl flex items-center justify-center mb-4">
                <v.icon size={20} className="text-gold-dark" />
              </div>
              <h3 className="font-display font-bold text-charcoal text-sm mb-2">{v.title}</h3>
              <p className="text-gray-text text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <main className="page-enter">
      <HeroSection />
      <MissionSection />
      <ValuesSection />

      {/* Compliance section */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="max-w-3xl mx-auto text-center">
            <span className="tag-gold mb-4">Regulatory Compliance</span>
            <h2 className="display-md text-charcoal mb-8">Licensed, Regulated & Fully Compliant</h2>
            <div className="grid sm:grid-cols-3 gap-6 text-left">
              {[
                { title: 'TSBDE Regulated', desc: 'Regulated by the Texas State Board of Dental Examiners. All dentists hold valid Texas dental licences.' },
                { title: 'HIPAA Compliant', desc: 'Your personal health information is protected under strict HIPAA patient privacy regulations.' },
                { title: 'ADA Member', desc: 'Our practice follows the ethical guidelines of the American Dental Association.' },
              ].map((item) => (
                <div key={item.title} className="bg-milk rounded-2xl p-5">
                  <div className="font-display font-bold text-charcoal text-sm mb-2">{item.title}</div>
                  <p className="text-gray-text text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-charcoal text-white">
        <div className="wrap text-center">
          <h2 className="display-md text-white mb-5">Ready to Experience the Difference?</h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto">
            Join the growing TD Family Dentistry family. New patients always welcome.
          </p>
          <Link to="/contact" className="btn-gold">
            <CheckCircle size={16} /> Book Your Appointment
          </Link>
        </div>
      </section>
    </main>
  )
}
