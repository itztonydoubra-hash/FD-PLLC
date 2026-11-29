import { Link } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { ArrowRight, Award } from 'lucide-react'
import { team } from '../../data/practice'

export default function TeamPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  const doctors = team.filter((m) => m.title === 'DDS' && !m.placeholder)

  return (
    <section className="section bg-charcoal" ref={ref}>
      <div className="wrap">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/10 text-gold mb-4">
            Our Dentists
          </span>
          <h2 className="display-lg text-white mb-4">
            Meet the TD Family Dentistry Team
          </h2>
          <p className="text-white/70 text-base max-w-2xl mx-auto leading-relaxed">
            Our experienced dentists are committed to providing the highest standard of care in a
            welcoming, compassionate environment.
          </p>
        </div>

        {/* Doctor cards */}
        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {doctors.map((member, i) => (
            <div
              key={member.id}
              className={`bg-white/10 backdrop-blur-sm border border-white/15 rounded-3xl overflow-hidden hover:bg-white/15 transition-all duration-500 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Photo */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="font-display font-bold text-white text-lg leading-tight">
                    {member.name}
                  </div>
                  <div className="text-gold text-sm font-semibold">{member.role}</div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start gap-2 mb-4">
                  <Award size={16} className="text-gold mt-0.5 flex-shrink-0" />
                  <p className="text-white/70 text-sm italic">{member.bio}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {member.specialties.map((s) => (
                    <span
                      key={s}
                      className="text-xs bg-white/10 text-white/80 px-2.5 py-1 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-10 transition-all duration-700 delay-400 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Link to="/team" className="btn-white">
            Meet the Full Team
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
