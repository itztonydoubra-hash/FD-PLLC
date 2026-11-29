import { Link } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { Award, Shield, ExternalLink } from 'lucide-react'
import { team } from '../data/practice'

function TeamCard({ member, delay }: { member: (typeof team)[0]; delay: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <div
      ref={ref}
      className={`card overflow-hidden transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="relative h-64 overflow-hidden">
        <img src={member.img} alt={member.name} className="w-full h-full object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
        {member.placeholder && (
          <div className="absolute top-3 right-3 bg-gold text-white text-xs font-bold px-2.5 py-1 rounded-full">
            Placeholder
          </div>
        )}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="font-display font-bold text-white text-lg leading-tight">{member.name}</div>
          <div className="text-gold text-sm">{member.role}</div>
        </div>
      </div>
      <div className="p-6">
        {member.license && (
          <div className="flex items-center gap-2 text-xs text-gray-dark mb-3 italic">
            <Shield size={12} className="text-gold-dark flex-shrink-0" />
            {member.license}
          </div>
        )}
        <div className="flex items-start gap-2 mb-4">
          <Award size={15} className="text-gold mt-0.5 flex-shrink-0" />
          <p className="text-gray-text text-sm leading-relaxed italic">{member.bio}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {member.specialties.map((s) => (
            <span key={s} className="text-xs bg-milk text-charcoal font-semibold px-2.5 py-1 rounded-full">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function TeamPage() {
  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-gradient-to-br from-charcoal to-charcoal-dark text-white py-20 md:py-28">
        <div className="wrap text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/10 text-gold mb-5">
            Our Team
          </span>
          <h1 className="display-lg text-white mb-5">Meet the TD Family Dentistry Team</h1>
          <p className="text-white/70 text-base max-w-2xl mx-auto">
            Our dedicated team of dental professionals is committed to providing exceptional,
            compassionate care to every patient who walks through our doors.
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="bg-yellow-50 border-b border-yellow-200 py-3">
        <div className="wrap">
          <p className="text-yellow-800 text-xs text-center">
            ⚠️ <strong>Practice Note:</strong> Team member bios and photos marked as PLACEHOLDER are to be updated by TD Family Dentistry, PLLC. Licence numbers should be verified on <a href="https://tsbde.texas.gov" target="_blank" rel="noopener noreferrer" className="underline">tsbde.texas.gov</a>.
          </p>
        </div>
      </div>

      {/* Team grid */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <TeamCard key={member.id} member={member} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* TSBDE note */}
      <section className="section bg-milk">
        <div className="wrap max-w-3xl">
          <div className="bg-white rounded-2xl p-8 shadow-card text-center">
            <Shield size={32} className="text-gold-dark mx-auto mb-4" />
            <h2 className="font-display font-bold text-charcoal text-lg mb-3">
              Texas State Board of Dental Examiners
            </h2>
            <p className="text-gray-text text-sm leading-relaxed mb-4">
              All dentists at TD Family Dentistry, PLLC are licenced by the Texas State Board of
              Dental Examiners (TSBDE). You can verify any dentist's licence, check their status,
              and view any disciplinary history on the TSBDE website.
            </p>
            <a
              href="https://tsbde.texas.gov"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark inline-flex"
            >
              Verify Licences on TSBDE.texas.gov
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-charcoal text-white">
        <div className="wrap text-center">
          <h2 className="display-md text-white mb-5">Ready to Meet Our Team?</h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto">
            Book your appointment today and experience the TD Family Dentistry difference.
          </p>
          <Link to="/contact" className="btn-gold">Book an Appointment</Link>
        </div>
      </section>
    </main>
  )
}
