import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Phone, Menu, X, ChevronDown, ArrowRight } from 'lucide-react'
import { practice } from '../../data/practice'

const NAV = [
  { label: 'Home',         to: '/'            },
  { label: 'About',        to: '/about'        },
  {
    label: 'Services', to: '/services',
    children: [
      { label: 'All Services',         to: '/services'                       },
      { label: 'Dental Cleaning',      to: '/services/dental-cleaning'       },
      { label: 'Dental Implants',      to: '/services/dental-implants'       },
      { label: 'Teeth Whitening',      to: '/services/teeth-whitening'       },
      { label: 'Crowns & Bridges',     to: '/services/crowns-bridges'        },
      { label: 'Orthodontics',         to: '/services/orthodontics'          },
      { label: 'Root Canal',           to: '/services/root-canal'            },
      { label: 'Periodontal Therapy',  to: '/services/periodontal-therapy'   },
      { label: 'Veneers',              to: '/services/veneers'               },
    ],
  },
  { label: 'Our Team',     to: '/team'         },
  { label: 'New Patients', to: '/new-patients' },
  { label: 'Pricing',      to: '/pricing'      },
  { label: '🚨 Emergency', to: '/emergency', emergency: true },
  { label: 'Contact',      to: '/contact'      },
]

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const dropdownTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setActiveDropdown(null)
  }, [location])

  const openDropdown  = (label: string) => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current)
    setActiveDropdown(label)
  }
  const closeDropdown = () => {
    dropdownTimer.current = setTimeout(() => setActiveDropdown(null), 120)
  }

  return (
    <>
      {/* ════════════════════════════════════════════════════════
          FLOATING NAVBAR
          Position: fixed, sits ABOVE the page content.
          The hero behind it is fully visible — the nav floats
          over it like a card hovering in mid-air.
         ════════════════════════════════════════════════════════ */}
      <header
        className="fixed left-0 right-0 z-50"
        style={{ top: scrolled ? '10px' : '14px', transition: 'top 0.4s ease' }}
      >
        {/* ── The floating pill ── */}
        <div
          className="mx-auto transition-all duration-500"
          style={{
            maxWidth:        scrolled ? '1100px' : '1240px',
            padding:         '0 16px',
          }}
        >
          <nav
            style={{
              background:   scrolled
                ? 'rgba(255,255,255,0.97)'
                : 'rgba(255,255,255,0.88)',
              backdropFilter:        'blur(20px)',
              WebkitBackdropFilter:  'blur(20px)',
              borderRadius:          scrolled ? '16px' : '20px',
              border:                '1px solid rgba(255,255,255,0.9)',
              boxShadow:             scrolled
                ? '0 8px 40px rgba(0,0,0,0.14), 0 2px 8px rgba(0,0,0,0.08)'
                : '0 4px 24px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)',
              transition:            'all 0.5s cubic-bezier(0.4,0,0.2,1)',
              overflow:              'visible',
            }}
            aria-label="Main navigation"
          >
            <div
              className="flex items-center"
              style={{ height: scrolled ? '62px' : '70px', padding: '0 20px', transition: 'height 0.4s ease' }}
            >

              {/* ── LOGO — hard left ── */}
              <Link to="/"
                className="flex items-center gap-3 flex-shrink-0 group"
                aria-label="TD Family Dentistry PLLC — Home"
              >
                {/* Tooth mark */}
                <div
                  className="flex-shrink-0 flex items-center justify-center rounded-xl
                             group-hover:scale-105 transition-transform duration-300"
                  style={{
                    width:      '42px',
                    height:     '42px',
                    background: 'linear-gradient(135deg, #2c2c2c 0%, #4a4a4a 100%)',
                    boxShadow:  '0 2px 10px rgba(0,0,0,0.18)',
                  }}
                >
                  <svg viewBox="0 0 36 42" className="w-6 h-7" aria-hidden="true">
                    <path
                      d="M18 3C11.5 3 6 8 6 15.5c0 5 2 9.5 5 12L14 36h2.5l1-6c.9 1.5 2.5 2.5 4.5 2.5s3.6-1 4.5-2.5l1 6H30l3-8.5c3-2.5 5-7 5-12C38 8 24.5 3 18 3z"
                      fill="white"
                    />
                    <circle cx="13.5" cy="17" r="2.2" fill="#c9a84c" />
                    <circle cx="22.5" cy="17" r="2.2" fill="#c9a84c" />
                  </svg>
                </div>

                {/* Name block */}
                <div className="leading-none">
                  <div
                    className="font-display font-bold text-charcoal leading-tight"
                    style={{ fontSize: '15px', letterSpacing: '-0.3px' }}
                  >
                    TD Family Dentistry
                  </div>
                  <div
                    className="font-semibold tracking-widest uppercase"
                    style={{ fontSize: '9px', color: '#c9a84c', marginTop: '1px' }}
                  >
                    PLLC · Katy, TX
                  </div>
                </div>
              </Link>

              {/* ── THIN DIVIDER ── */}
              <div
                className="hidden lg:block flex-shrink-0 self-stretch"
                style={{
                  width: '1px', background: 'rgba(0,0,0,0.08)',
                  margin: '12px 20px',
                }}
                aria-hidden="true"
              />

              {/* ── NAV LINKS — clustered LEFT, not centered ── */}
              <div className="hidden lg:flex items-center gap-0.5 mr-auto">
                {NAV.map(link =>
                  link.children ? (
                    <div
                      key={link.label}
                      className="relative"
                      onMouseEnter={() => openDropdown(link.label)}
                      onMouseLeave={closeDropdown}
                    >
                      <NavLink
                        to={link.to}
                        className={({ isActive }) =>
                          `flex items-center gap-1 text-sm font-semibold rounded-xl px-3.5 py-2
                           transition-all duration-200 ${
                            isActive
                              ? 'bg-charcoal/8 text-charcoal'
                              : 'text-charcoal/70 hover:text-charcoal hover:bg-charcoal/5'
                          }`
                        }
                      >
                        {link.label}
                        <ChevronDown
                          size={13}
                          className={`transition-transform duration-200 ${
                            activeDropdown === link.label ? 'rotate-180' : ''
                          }`}
                        />
                      </NavLink>

                      {/* Dropdown */}
                      {activeDropdown === link.label && (
                        <div
                          className="absolute left-0 mt-1 py-2 z-50"
                          style={{
                            top:          '100%',
                            width:        '220px',
                            background:   'rgba(255,255,255,0.98)',
                            backdropFilter: 'blur(20px)',
                            borderRadius: '16px',
                            border:       '1px solid rgba(0,0,0,0.07)',
                            boxShadow:    '0 16px 48px rgba(0,0,0,0.14)',
                          }}
                          onMouseEnter={() => openDropdown(link.label)}
                          onMouseLeave={closeDropdown}
                        >
                          {link.children.map(child => (
                            <NavLink
                              key={child.to}
                              to={child.to}
                              className={({ isActive }) =>
                                `flex items-center justify-between mx-2 px-3 py-2.5 rounded-xl
                                 text-sm transition-colors duration-150 ${
                                  isActive
                                    ? 'bg-gold/10 text-charcoal font-semibold'
                                    : 'text-charcoal/70 hover:bg-charcoal/5 hover:text-charcoal'
                                }`
                              }
                            >
                              {child.label}
                              <ArrowRight size={12} className="opacity-0 group-hover:opacity-100" />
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
                        `text-sm font-semibold rounded-xl px-3.5 py-2
                         transition-all duration-200 ${
                          link.emergency
                            ? isActive
                              ? 'bg-red-600 text-white'
                              : 'text-red-600 hover:bg-red-50 font-bold'
                            : isActive
                              ? 'bg-charcoal/8 text-charcoal'
                              : 'text-charcoal/70 hover:text-charcoal hover:bg-charcoal/5'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  )
                )}
              </div>

              {/* ── RIGHT: Phone + CTA — pushed to far right ── */}
              <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
                <a
                  href={`tel:${practice.contact.phoneRaw}`}
                  className="flex items-center gap-1.5 text-xs font-bold text-charcoal/60
                             hover:text-charcoal transition-colors"
                >
                  <Phone size={13} aria-hidden="true" />
                  {practice.contact.phone}
                </a>

                {/* Book button — gold pill */}
                <Link
                  to="/contact#appointment-form"
                  className="flex items-center gap-2 text-xs font-bold text-white
                             rounded-xl px-5 py-2.5 transition-all duration-200
                             hover:scale-105 active:scale-95"
                  style={{
                    background:  'linear-gradient(135deg, #c9a84c 0%, #a07830 100%)',
                    boxShadow:   '0 4px 16px rgba(201,168,76,0.35)',
                    letterSpacing: '0.02em',
                  }}
                  onClick={e => {
                    if (location.pathname === '/') {
                      e.preventDefault()
                      document.getElementById('appointment-form')?.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                >
                  Book Appointment
                </Link>
              </div>

              {/* ── MOBILE BURGER ── */}
              <button
                className="lg:hidden ml-auto p-2 rounded-xl text-charcoal
                           hover:bg-charcoal/8 transition-colors"
                onClick={() => setMobileOpen(o => !o)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </nav>
        </div>

        {/* ── MOBILE DRAWER ── drops below the floating pill ── */}
        {mobileOpen && (
          <div
            className="lg:hidden mx-4 mt-2 rounded-2xl overflow-hidden"
            style={{
              background:   'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(20px)',
              border:       '1px solid rgba(0,0,0,0.07)',
              boxShadow:    '0 16px 48px rgba(0,0,0,0.14)',
            }}
          >
            <div className="p-4 space-y-1 max-h-[75vh] overflow-y-auto">
              {NAV.map(link => (
                <div key={link.label}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                        link.emergency
                          ? 'text-red-600 hover:bg-red-50'
                          : isActive
                            ? 'bg-charcoal text-white'
                            : 'text-charcoal hover:bg-charcoal/8'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                  {link.children && (
                    <div className="ml-4 mt-1 space-y-0.5 pl-3 border-l-2 border-gold/30">
                      {link.children.slice(1).map(child => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          className={({ isActive }) =>
                            `block px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                              isActive
                                ? 'text-charcoal font-bold'
                                : 'text-charcoal/60 hover:text-charcoal'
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
              <div className="pt-3 space-y-2 border-t border-charcoal/8">
                <Link to="/contact" className="btn-gold w-full justify-center">
                  Book Appointment
                </Link>
                <a
                  href={`tel:${practice.contact.phoneRaw}`}
                  className="btn-outline w-full justify-center"
                >
                  <Phone size={15} />
                  {practice.contact.phone}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ── SPACER — pushes hero content down so it starts BELOW the floating nav ── */}
      {/* Not sticky-top padding — the hero deliberately starts at the very top
          so the floating nav overlaps it, making the float visually dramatic */}
    </>
  )
}
