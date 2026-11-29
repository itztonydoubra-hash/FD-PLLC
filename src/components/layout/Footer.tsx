import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, AlertTriangle } from 'lucide-react'
import { practice } from '../../data/practice'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Team', to: '/team' },
  { label: 'All Services', to: '/services' },
  { label: 'New Patients', to: '/new-patients' },
  { label: 'Pricing & Insurance', to: '/pricing' },
  { label: 'Patient Reviews', to: '/reviews' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Contact Us', to: '/contact' },
]

const serviceLinks = [
  { label: 'Teeth Cleaning', to: '/services/dental-cleaning' },
  { label: 'Dental Implants', to: '/services/dental-implants' },
  { label: 'Teeth Whitening', to: '/services/teeth-whitening' },
  { label: 'Crowns & Bridges', to: '/services/crowns-bridges' },
  { label: 'Orthodontics', to: '/services/orthodontics' },
  { label: 'Root Canal', to: '/services/root-canal' },
  { label: 'Veneers', to: '/services/veneers' },
  { label: 'Emergency Dental', to: '/emergency' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-charcoal-dark to-charcoal text-white">
      {/* Emergency box */}
      <div className="bg-red-700 py-4">
        <div className="wrap flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <AlertTriangle size={20} className="text-yellow-300 flex-shrink-0" />
            <span className="font-semibold text-sm">
              Dental Emergency? We have same-day appointments available.
            </span>
          </div>
          <a
            href={`tel:${practice.contact.phoneRaw}`}
            className="bg-white text-red-700 font-bold text-sm px-6 py-2 rounded-lg hover:bg-red-50 transition-colors flex-shrink-0"
          >
            Call Now: {practice.contact.phone}
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="wrap py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                  <path d="M12 3c-1.2 0-2.2.5-2.9 1.2C8.4 3.5 7.4 3 6.2 3 4.1 3 2.5 4.8 2.5 7c0 1.8.6 3.4 1.6 4.7L7 19c.4 1.2 1.2 2.4 2 2.4.6 0 1.2-.6 1.6-1.4L12 17l1.4 3c.4.8 1 1.4 1.6 1.4.8 0 1.6-1.2 2-2.4l2.9-7.3C20.9 10.4 21.5 8.8 21.5 7c0-2.2-1.6-4-3.7-4-1.2 0-2.2.5-2.9 1.2C14.2 3.5 13.2 3 12 3z" />
                </svg>
              </div>
              <div>
                <div className="font-display font-bold text-white text-base leading-tight">
                  TD Family Dentistry
                </div>
                <div className="text-gold-dark-light text-xs leading-tight">PLLC</div>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Uncompromising excellence in family and cosmetic dentistry. Serving Katy, TX and
              surrounding communities.
            </p>
            <div className="text-xs text-white/50 italic">
              Regulated by the Texas State Board of Dental Examiners (TSBDE)
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-widest">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/70 hover:text-gold text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-widest">
              Our Services
            </h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/70 hover:text-gold text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & hours */}
          <div>
            <h3 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-widest">
              Contact & Hours
            </h3>
            <ul className="space-y-3 mb-5">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-gold mt-0.5 flex-shrink-0" />
                <a
                  href={practice.address.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white text-sm transition-colors leading-relaxed"
                >
                  {practice.address.street}
                  <br />
                  {practice.address.city}, {practice.address.state} {practice.address.zip}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-gold flex-shrink-0" />
                <a
                  href={`tel:${practice.contact.phoneRaw}`}
                  className="text-white/70 hover:text-white text-sm transition-colors"
                >
                  {practice.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-gold flex-shrink-0" />
                <a
                  href={`mailto:${practice.contact.email}`}
                  className="text-white/70 hover:text-white text-sm transition-colors"
                >
                  {practice.contact.email}
                </a>
              </li>
            </ul>

            {/* Hours table */}
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <Clock size={13} className="text-gold" />
                <span className="text-xs font-bold uppercase tracking-widest text-white/80">
                  Office Hours
                </span>
              </div>
              <table className="text-xs w-full">
                <tbody>
                  {practice.hours.map((h) => (
                    <tr key={h.day} className="border-b border-white/5">
                      <td className="py-1 text-white/60 w-24">{h.day}</td>
                      <td className={`py-1 text-right font-medium ${h.closed ? 'text-red-400' : 'text-white/90'}`}>
                        {h.closed ? 'Closed' : `${h.open} – ${h.close}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5">
        <div className="wrap flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <span>
            © {year} {practice.name}. All rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>Regulated by TSBDE · tsbde.texas.gov</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
