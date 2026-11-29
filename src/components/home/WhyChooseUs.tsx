import { useInView } from 'react-intersection-observer'
import { Users, Zap, Heart, Baby, CreditCard, AlertTriangle } from 'lucide-react'

const reasons = [
  {
    icon: Users,
    title: 'Experienced Dental Team',
    desc: 'Dr. Tracy Petry DDS and Dr. Dana Raspberry DDS bring decades of combined expertise in family, cosmetic, and restorative dentistry.',
  },
  {
    icon: Zap,
    title: 'State-of-the-Art Technology',
    desc: 'We invest in the latest dental technology — digital X-rays, modern equipment — to deliver accurate diagnoses and outstanding results.',
  },
  {
    icon: Heart,
    title: 'Comfortable, Relaxing Environment',
    desc: 'Our welcoming practice is designed to put even nervous patients at ease. Your comfort is our top priority at every appointment.',
  },
  {
    icon: Baby,
    title: 'Family-Friendly Practice',
    desc: 'From toddlers to seniors, we care for all ages under one roof. We love building lasting relationships with every member of your family.',
  },
  {
    icon: CreditCard,
    title: 'Flexible Payment Options',
    desc: 'We accept most PPO insurance plans and offer CareCredit financing so you can get the care you need without financial stress.',
  },
  {
    icon: AlertTriangle,
    title: 'Same-Day Emergency Care',
    desc: "Dental emergencies don't wait — neither do we. We reserve same-day slots for urgent dental problems and provide prompt, effective relief.",
  },
]

export default function WhyChooseUs() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section bg-gray-light" ref={ref}>
      <div className="wrap">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="tag-dark mb-4">Why Choose Us</span>
          <h2 className="display-lg text-charcoal mb-4">
            6 Reasons Katy Families Choose TD Family Dentistry
          </h2>
          <p className="body-lg max-w-2xl mx-auto">
            We are more than a dental practice — we are a trusted partner in your family's
            long-term oral health and wellbeing.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <div
              key={reason.title}
              className={`bg-white rounded-2xl p-6 shadow-card hover:shadow-card-lg hover:-translate-y-1 transition-all duration-500 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-12 h-12 bg-milk rounded-xl flex items-center justify-center mb-4">
                <reason.icon size={22} className="text-gold-dark" />
              </div>
              <h3 className="font-display font-bold text-charcoal text-base mb-2">
                {reason.title}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
