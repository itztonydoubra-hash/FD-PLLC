import { Link } from 'react-router-dom'
import { Phone, AlertTriangle, Clock, CheckCircle } from 'lucide-react'
import { practice } from '../data/practice'

const emergencyTypes = [
  { emoji: '😖', title: 'Severe Toothache', desc: 'Persistent, intense pain that interferes with daily activities or keeps you awake at night.' },
  { emoji: '🦷', title: 'Knocked-Out Tooth', desc: 'Time-critical — a knocked-out tooth can often be reimplanted if you act within 30–60 minutes.' },
  { emoji: '💔', title: 'Broken or Cracked Tooth', desc: 'A tooth broken by trauma, a fall, or biting hard objects — especially if causing pain or sharp edges.' },
  { emoji: '👑', title: 'Lost Crown or Filling', desc: 'A missing crown or filling leaves your tooth exposed and vulnerable to pain and further damage.' },
  { emoji: '🔴', title: 'Dental Abscess / Infection', desc: 'A dental abscess is a serious infection that can spread if untreated. Symptoms include severe throbbing pain, fever, and facial swelling.' },
  { emoji: '🫀', title: 'Facial Swelling', desc: 'Swelling around the jaw, face, or neck can indicate a spreading infection requiring urgent attention.' },
  { emoji: '🩸', title: 'Uncontrolled Bleeding', desc: 'Significant bleeding from the mouth that does not stop with gentle pressure after 10–15 minutes.' },
  { emoji: '🏥', title: 'Soft Tissue Injury', desc: 'Lacerations or injuries to the cheeks, lips, gums, or tongue that may require treatment.' },
]

const emergencySteps = [
  { num: '01', title: 'Call Us Immediately', desc: `Phone ${practice.contact.phone} as early as possible. Calling early secures the first available same-day slot.` },
  { num: '02', title: 'First Aid Guidance', desc: 'Our team will give you first aid instructions over the phone to minimise pain and prevent further damage.' },
  { num: '03', title: 'Come Straight In', desc: 'Head to 22167 Westheimer Pkwy Ste 110, Katy, TX 77450. We\'ll prioritise your assessment upon arrival.' },
  { num: '04', title: 'Emergency Treatment', desc: 'We\'ll diagnose and stabilise your condition, providing same-day treatment or a clear plan for follow-up.' },
]

export default function EmergencyPage() {
  return (
    <main className="page-enter">
      {/* Emergency hero - red/urgent design */}
      <section className="bg-gradient-to-br from-red-800 to-red-900 text-white py-16 md:py-24">
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle size={20} className="text-yellow-300" />
                <span className="text-yellow-300 font-bold text-sm uppercase tracking-widest">Dental Emergency</span>
              </div>
              <h1 className="display-lg text-white mb-5">Same-Day Emergency Dental Care in Katy, TX</h1>
              <p className="text-white/80 text-base mb-8 leading-relaxed">
                Dental emergencies happen without warning. At TD Family Dentistry, we reserve
                same-day slots every day for urgent dental needs. Don't wait — call now.
              </p>
              <a
                href={`tel:${practice.contact.phoneRaw}`}
                className="inline-flex items-center gap-3 bg-white text-red-800 font-bold text-lg px-8 py-4 rounded-xl hover:bg-red-50 transition-colors shadow-lg"
              >
                <Phone size={22} />
                Call Now: {practice.contact.phone}
              </a>
            </div>

            {/* Emergency call card */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8">
              <div className="text-center mb-6">
                <Clock size={32} className="text-yellow-300 mx-auto mb-3" />
                <h2 className="font-display font-bold text-white text-xl mb-2">We Are Open</h2>
                <div className="space-y-1 text-sm">
                  {practice.hours.filter((h) => !h.closed).map((h) => (
                    <div key={h.day} className="flex justify-between text-white/80 max-w-xs mx-auto">
                      <span>{h.day}</span>
                      <span className="font-semibold">{h.open} – {h.close}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t border-white/20 pt-5 text-center">
                <p className="text-white/70 text-sm mb-3">
                  Outside office hours? Please call for after-hours guidance.
                </p>
                <div className="bg-red-700/50 rounded-xl p-3 text-xs text-white/80">
                  <strong className="text-yellow-300">⚠️ Life-threatening emergency?</strong><br />
                  Severe swelling, difficulty breathing or swallowing — call 911 immediately.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 911 guidance */}
      <div className="bg-red-100 border-y border-red-200 py-4">
        <div className="wrap flex items-start gap-3">
          <AlertTriangle size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-red-800">
            <strong>When to call 911 / go to the ER:</strong> If you have severe facial swelling, difficulty breathing or swallowing, an uncontrolled airway, or signs of a heart attack — call 911 immediately. These are life-threatening emergencies beyond dental care.
          </div>
        </div>
      </div>

      {/* Emergency types */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="text-center mb-12">
            <span className="tag-dark mb-4">What Counts as an Emergency?</span>
            <h2 className="display-md text-charcoal">8 Common Dental Emergencies We Treat</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {emergencyTypes.map((type) => (
              <div key={type.title} className="bg-red-50 border border-red-100 rounded-2xl p-5 hover:border-red-300 transition-colors">
                <div className="text-3xl mb-3">{type.emoji}</div>
                <h3 className="font-display font-bold text-charcoal text-sm mb-2">{type.title}</h3>
                <p className="text-gray-text text-xs leading-relaxed">{type.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process steps */}
      <section className="section bg-milk">
        <div className="wrap">
          <div className="text-center mb-12">
            <span className="tag-dark mb-4">Our Emergency Process</span>
            <h2 className="display-md text-charcoal">What Happens When You Call</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {emergencySteps.map((step) => (
              <div key={step.num} className="bg-white rounded-2xl p-6 shadow-card text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-display font-bold text-red-700 text-base">{step.num}</span>
                </div>
                <h3 className="font-display font-bold text-charcoal text-sm mb-2">{step.title}</h3>
                <p className="text-gray-text text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* First aid tips */}
      <section className="section bg-white">
        <div className="wrap max-w-3xl">
          <div className="text-center mb-10">
            <span className="tag-gold mb-4">First Aid</span>
            <h2 className="display-md text-charcoal">Emergency First Aid Tips</h2>
          </div>
          <div className="space-y-4">
            {[
              { title: '🦷 Knocked-Out Tooth', tip: 'Handle the tooth by the crown (not the root). Rinse gently with milk or saline. Try to reinsert into the socket, or keep in milk/saliva. Seek dental care within 30–60 minutes — the sooner the better.' },
              { title: '😖 Severe Toothache', tip: 'Rinse with warm salt water. Take over-the-counter pain relief (follow package instructions). Do NOT place aspirin directly on the tooth or gum. Call us immediately.' },
              { title: '👑 Lost Crown', tip: 'If you have the crown, you can temporarily reattach it with dental cement (from a pharmacy) or toothpaste. Avoid chewing on that side. Call us for a same-day appointment.' },
              { title: '🔴 Dental Abscess', tip: 'Rinse with warm salt water to reduce pain. Do NOT attempt to drain the abscess yourself. Seek dental care urgently — dental infections can be life-threatening if not treated.' },
            ].map((item) => (
              <div key={item.title} className="bg-milk rounded-2xl p-5">
                <h3 className="font-display font-bold text-charcoal text-sm mb-2">{item.title}</h3>
                <p className="text-gray-text text-sm leading-relaxed">{item.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-red-800 text-white">
        <div className="wrap text-center">
          <AlertTriangle size={32} className="text-yellow-300 mx-auto mb-4" />
          <h2 className="display-md text-white mb-5">Dental Emergency? Don't Wait.</h2>
          <p className="text-white/80 mb-8 max-w-lg mx-auto">
            Call TD Family Dentistry immediately. We'll get you seen as quickly as possible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${practice.contact.phoneRaw}`} className="inline-flex items-center justify-center gap-2 bg-white text-red-800 font-bold px-8 py-3.5 rounded-xl hover:bg-red-50 transition-colors">
              <Phone size={18} /> {practice.contact.phone}
            </a>
            <Link to="/contact" className="btn-white">
              <CheckCircle size={16} /> Book Online
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
