import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Phone, Menu, X, ChevronDown, Calendar } from 'lucide-react'
import { practice } from '../../data/practice'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  {
    label: 'Services',
    to: '/services',
    children: [
      { label: 'All Services', to: '/services' },
      { label: 'Dental Cleaning', to: '/services/dental-cleaning' },
      { label: 'Dental Implants', to: '/services/dental-implants' },
      { label: 'Teeth Whitening', to: '/services/teeth-whitening' },
      { label: 'Crowns & Bridges', to: '/services/crowns-bridges' },
      { label: 'Orthodontics', to: '/services/orthodontics' },
      { label: 'Root Canal', to: '/services/root-canal' },
      { label: 'Periodontal Therapy', to: '/services/periodontal-therapy' },
      { label: 'Veneers', to: '/services/veneers' },
    ],
  },
  { label: 'Our Team', to: '/team' },
  { label: 'New Patients', to: '/new-patients' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Emergencies', to: '/emergency', emergency: true },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [location])

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-charcoal text-white text-xs py-2">
        <div className="wrap flex items-center justify-between gap-4">
          <span className="hidden sm:inline font-semibold tracking-wide">
            ✅ Accepting New Patients in Katy, TX
          </span>
          <a
            href={`tel:${practice.contact.phoneRaw}`}
            className="flex items-center gap-1.5 font-semibold hover:text-gold transition-colors ml-auto sm:ml-0"
          >
            <Phone size={13} />
            {practice.contact.phone}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`bg-white transition-shadow duration-300 ${
          scrolled ? 'shadow-card-lg' : 'shadow-sm'
        }`}
      >
        <div className="wrap flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-9 h-9 bg-charcoal rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M12 3c-1.2 0-2.2.5-2.9 1.2C8.4 3.5 7.4 3 6.2 3 4.1 3 2.5 4.8 2.5 7c0 1.8.6 3.4 1.6 4.7L7 19c.4 1.2 1.2 2.4 2 2.4.6 0 1.2-.6 1.6-1.4L12 17l1.4 3c.4.8 1 1.4 1.6 1.4.8 0 1.6-1.2 2-2.4l2.9-7.3C20.9 10.4 21.5 8.8 21.5 7c0-2.2-1.6-4-3.7-4-1.2 0-2.2.5-2.9 1.2C14.2 3.5 13.2 3 12 3z" />
              </svg>
            </div>
            <div>
              <div className="font-display font-bold text-charcoal text-base leading-tight">
                TD Family Dentistry
              </div>
              <div className="text-gold-dark text-xs font-semibold leading-tight">PLLC</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${
                        isActive
                          ? 'text-charcoal bg-milk'
                          : 'text-ink hover:text-charcoal hover:bg-gray-light'
                      }`
                    }
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                    />
                  </NavLink>
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-card-lg border border-gray-mid py-2 z-50">
                      {link.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          className={({ isActive }) =>
                            `block px-4 py-2.5 text-sm transition-colors duration-200 ${
                              isActive
                                ? 'text-charcoal bg-milk font-semibold'
                                : 'text-ink hover:bg-milk hover:text-charcoal'
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.to}
                  className={({ isActive }) =>
                    `px-3 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${
                      link.emergency
                        ? isActive
                          ? 'text-white bg-red-600'
                          : 'text-red-600 hover:bg-red-50 font-bold'
                        : isActive
                          ? 'text-charcoal bg-milk'
                          : 'text-ink hover:text-charcoal hover:bg-gray-light'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
          </div>

          {/* Book button + mobile toggle */}
          <div className="flex items-center gap-2">
            <Link to="/contact" className="btn-gold hidden md:inline-flex text-xs px-5 py-2.5">
              <Calendar size={14} />
              Book Appointment
            </Link>
            <button
              className="lg:hidden p-2 rounded-lg text-ink hover:bg-gray-light transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-mid bg-white max-h-[80vh] overflow-y-auto">
            <div className="wrap py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `block px-4 py-3 text-sm font-semibold rounded-lg transition-colors ${
                        link.emergency
                          ? 'text-red-600 hover:bg-red-50'
                          : isActive
                            ? 'text-white bg-charcoal'
                            : 'text-ink hover:bg-milk hover:text-charcoal'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                  {link.children && (
                    <div className="ml-4 mt-1 space-y-0.5 border-l-2 border-gold-pale pl-3">
                      {link.children.slice(1).map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          className={({ isActive }) =>
                            `block px-3 py-2 text-xs font-medium rounded-md transition-colors ${
                              isActive
                                ? 'text-charcoal font-semibold'
                                : 'text-gray-text hover:text-charcoal'
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-3 border-t border-gray-mid">
                <Link to="/contact" className="btn-gold w-full justify-center">
                  <Calendar size={16} />
                  Book Appointment
                </Link>
                <a
                  href={`tel:${practice.contact.phoneRaw}`}
                  className="btn-outline w-full justify-center mt-2"
                >
                  <Phone size={16} />
                  {practice.contact.phone}
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
