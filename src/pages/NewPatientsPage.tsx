import { Link } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { CheckCircle, FileText, CreditCard, Heart, Phone } from 'lucide-react'
import { practice } from '../data/practice'

const steps = [
  { icon: Phone, num: '01', title: 'Call or Book Online', desc: 'Contact us at (281) 829-7887 or use our online booking form to schedule your first appointment. Tell us what brings you in and we\'ll set aside the right amount of time.' },
  { icon: FileText, num: '02', title: 'Complete New Patient Forms', desc: 'Download and complete your new patient registration and medical history forms before your visit to save time. We\'ll also need your insurance information.' },
  { icon: Heart, num: '03', title: 'Arrive & Get Comfortable', desc: 'Arrive 10–15 minutes early to your first appointment. Our friendly team will welcome you, answer any questions, and make you feel right at home.' },
  { icon: CheckCircle, num: '04', title: 'Your First Appointment', desc: 'Your first visit includes a comprehensive oral examination, digital X-rays, and a personalised treatment plan. This is your chance to share your goals and concerns.' },
]

const bringItems = [
  'Valid government-issued photo ID',
  'Dental insurance card(s)',
  'List of current medications and dosages',
  'List of any medical conditions or allergies',
  'Previous dental X-rays (if available)',
  'Completed new patient forms',
  'Payment method (card, cash, CareCredit)',
]

export default function NewPatientsPage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-gradient-to-br from-charcoal to-charcoal-dark text-white py-20 md:py-28">
        <div className="wrap text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/10 text-gold mb-5">
            New Patients
          </span>
          <h1 className="display-lg text-white mb-5">Welcome to TD Family Dentistry!</h1>
          <p className="text-white/70 text-base max-w-2xl mx-auto">
            We're so glad you chose us as your dental home. Here's everything you need to know
            to get started on your journey to excellent oral health.
          </p>
        </div>
      </section>

      {/* 4-step process */}
      <section className="section bg-white" ref={ref}>
        <div className="wrap">
          <div className={`text-center mb-14 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <span className="tag-dark mb-4">Getting Started</span>
            <h2 className="display-md text-charcoal">Your First Visit — Step by Step</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className={`bg-milk rounded-2xl p-6 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 bg-charcoal rounded-xl flex items-center justify-center mb-4">
                  <step.icon size={22} className="text-white" />
                </div>
                <div className="text-gold font-display font-bold text-sm mb-1">{step.num}</div>
                <h3 className="font-display font-bold text-charcoal text-base mb-2">{step.title}</h3>
                <p className="text-gray-text text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to bring */}
      <section className="section bg-gray-light">
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="tag-dark mb-4">Be Prepared</span>
              <h2 className="display-md text-charcoal mb-5">What to Bring to Your First Visit</h2>
              <ul className="space-y-3">
                {bringItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-text">
                    <CheckCircle size={16} className="text-gold-dark mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 bg-milk rounded-xl p-4 text-sm text-charcoal">
                <strong>Tip:</strong> Arrive 10–15 minutes early to complete any remaining paperwork and get settled in comfortably.
              </div>
            </div>

            {/* Insurance & payment */}
            <div>
              <span className="tag-gold mb-4">Insurance & Payment</span>
              <h2 className="display-md text-charcoal mb-5">Insurance & Payment Options</h2>
              <p className="body-lg mb-5">
                We accept most PPO dental insurance plans and work hard to maximise your benefits.
                Our team will verify your coverage before your appointment so there are no surprises.
              </p>
              <div className="bg-white rounded-2xl p-5 shadow-card mb-4">
                <h3 className="font-display font-bold text-charcoal text-sm mb-3">Insurance Plans We Accept</h3>
                <ul className="space-y-1.5">
                  {practice.insurance.plans.map((plan) => (
                    <li key={plan} className="flex items-center gap-2 text-sm text-gray-text">
                      <span className="w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                      {plan}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gold-pale rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <CreditCard size={20} className="text-gold-dark mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-display font-bold text-charcoal text-sm mb-1">CareCredit Financing</h3>
                    <p className="text-gray-text text-sm leading-relaxed">
                      No insurance? No problem. CareCredit offers flexible payment plans — often with
                      0% interest promotional periods. Ask our front desk for details.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="section bg-milk">
        <div className="wrap max-w-3xl">
          <div className="text-center mb-10">
            <span className="tag-dark mb-4">What to Expect</span>
            <h2 className="display-md text-charcoal">Your Comprehensive First Exam</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { title: 'Full Oral Examination', desc: 'A thorough check of all teeth, gums, bite, and oral tissues.' },
              { title: 'Digital X-Rays', desc: 'State-of-the-art digital X-rays for a complete picture of your oral health.' },
              { title: 'Gum Health Assessment', desc: 'Measurement of gum pockets and assessment for signs of gum disease.' },
              { title: 'Oral Cancer Screening', desc: 'Visual and manual screening for early signs of oral cancer.' },
              { title: 'Professional Cleaning', desc: 'Removal of tartar and plaque, followed by polishing.' },
              { title: 'Treatment Plan', desc: 'A personalised, prioritised plan for any work recommended.' },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-5 shadow-card">
                <h3 className="font-semibold text-charcoal text-sm mb-1.5">{item.title}</h3>
                <p className="text-gray-text text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-charcoal text-white">
        <div className="wrap text-center">
          <h2 className="display-md text-white mb-5">Ready to Book Your First Visit?</h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto">
            We can't wait to meet you! Call us or book online — new patients always welcome.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-gold">Book Online</Link>
            <a href={`tel:${practice.contact.phoneRaw}`} className="btn-white">
              <Phone size={16} /> {practice.contact.phone}
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
