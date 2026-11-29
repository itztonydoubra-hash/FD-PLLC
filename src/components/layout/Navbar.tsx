import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Phone, Menu, X, ChevronDown } from 'lucide-react'
import { practice } from '../../data/practice'

const NAV = [
  { label: 'Home',         to: '/'            },
  { label: 'About',        to: '/about'        },
  {
    label: 'Services', to: '/services',
    children: [
      { label: 'All Services',         to: '/services'                      },
      { label: 'Dental Cleaning',      to: '/services/dental-cleaning'      },
      { label: 'Dental Implants',      to: '/services/dental-implants'      },
      { label: 'Teeth Whitening',      to: '/services/teeth-whitening'      },
      { label: 'Crowns & Bridges',     to: '/services/crowns-bridges'       },
      { label: 'Orthodontics',         to: '/services/orthodontics'         },
      { label: 'Root Canal',           to: '/services/root-canal'           },
      { label: 'Periodontal Therapy',  to: '/services/periodontal-therapy'  },
      { label: 'Veneers',              to: '/services/veneers'              },
    ],
  },
  { label: 'Our Team',     to: '/team'         },
  { label: 'New Patients', to: '/new-patients' },
  { label: 'Pricing',      to: '/pricing'      },
  { label: '🚨 Emergency', to: '/emergency', emergency: true },
  { label: 'Contact',      to: '/contact'      },
]

export default function Navbar() {
  const [scrolled,       setScrolled]       = useState(false)
  const [mobileOpen,     setMobileOpen]     = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const dropTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setMobileOpen(false); setActiveDropdown(null) }, [location])

  const openDD  = (l: string) => { if (dropTimer.current) clearTimeout(dropTimer.current); setActiveDropdown(l) }
  const closeDD = ()           => { dropTimer.current = setTimeout(() => setActiveDropdown(null), 150) }

  return (
    <>
      {/* ══════════════════════════════════════════════
          FLOATING NAV — fixed, mid-air above hero
         ══════════════════════════════════════════════ */}
      <header
        style={{
          position:   'fixed',
          top:        scrolled ? '8px' : '16px',
          left:       0,
          right:      0,
          zIndex:     9999,
          transition: 'top 0.4s cubic-bezier(0.4,0,0.2,1)',
          pointerEvents: 'none',         /* let clicks pass through the gap */
        }}
      >
        {/* Inner wrapper — this IS the floating pill */}
        <div
          style={{
            pointerEvents: 'auto',
            margin:        '0 auto',
            maxWidth:      scrolled ? '1080px' : '1200px',
            padding:       '0 20px',
            transition:    'max-width 0.5s cubic-bezier(0.4,0,0.2,1)',
          }}
        >
          <nav
            aria-label="Main navigation"
            style={{
              display:               'flex',
              alignItems:            'center',
              height:                scrolled ? '60px' : '68px',
              padding:               '0 24px',
              background:            scrolled
                ? 'rgba(255,255,255,0.96)'
                : 'rgba(255,255,255,0.82)',
              backdropFilter:        'blur(24px)',
              WebkitBackdropFilter:  'blur(24px)',
              borderRadius:          scrolled ? '14px' : '22px',
              border:                '1.5px solid rgba(255,255,255,0.95)',
              boxShadow:             scrolled
                ? '0 12px 48px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.10)'
                : '0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.07)',
              transition:            'all 0.5s cubic-bezier(0.4,0,0.2,1)',
              gap:                   '0',
            }}
          >
            {/* ── LOGO — left ── */}
            <Link
              to="/"
              aria-label="TD Family Dentistry PLLC"
              style={{
                display:    'flex',
                alignItems: 'center',
                gap:        '11px',
                flexShrink: 0,
                textDecoration: 'none',
              }}
            >
              <div style={{
                width:        '40px',
                height:       '40px',
                borderRadius: '11px',
                background:   'linear-gradient(135deg,#1a1a1a 0%,#3a3a3a 100%)',
                boxShadow:    '0 3px 12px rgba(0,0,0,0.22)',
                display:      'flex',
                alignItems:   'center',
                justifyContent: 'center',
                flexShrink:   0,
              }}>
                <svg viewBox="0 0 36 44" width="22" height="27" aria-hidden="true">
                  <path d="M18 3C11.5 3 6 8.5 6 16c0 5.5 2.2 10.5 5.5 13L14.5 38h3l1-6.5c.9 1.6 2.6 2.7 4.5 2.7s3.6-1.1 4.5-2.7l1 6.5h3l3-9c3.3-2.5 5.5-7.5 5.5-13C37 8.5 24.5 3 18 3z" fill="white"/>
                  <circle cx="13.5" cy="17.5" r="2.3" fill="#c9a84c"/>
                  <circle cx="22.5" cy="17.5" r="2.3" fill="#c9a84c"/>
                </svg>
              </div>
              <div style={{ lineHeight: 1 }}>
                <div style={{
                  fontFamily:    'Raleway, sans-serif',
                  fontWeight:    700,
                  fontSize:      '14.5px',
                  color:         '#1a1a1a',
                  letterSpacing: '-0.3px',
                  whiteSpace:    'nowrap',
                }}>
                  TD Family Dentistry
                </div>
                <div style={{
                  fontFamily:    'Lato, sans-serif',
                  fontWeight:    700,
                  fontSize:      '9px',
                  color:         '#c9a84c',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  marginTop:     '2px',
                }}>
                  PLLC · Katy, TX
                </div>
              </div>
            </Link>

            {/* ── SPACER — pushes nav links + buttons to the RIGHT ── */}
            <div style={{ flex: 1 }} />

            {/* ── NAV LINKS — RIGHT SIDE ── */}
            <div
              className="hidden lg:flex"
              style={{ alignItems: 'center', gap: '2px' }}
            >
              {NAV.map(link =>
                link.children ? (
                  <div
                    key={link.label}
                    style={{ position: 'relative' }}
                    onMouseEnter={() => openDD(link.label)}
                    onMouseLeave={closeDD}
                  >
                    <NavLink
                      to={link.to}
                      style={({ isActive }) => ({
                        display:       'flex',
                        alignItems:    'center',
                        gap:           '4px',
                        padding:       '7px 12px',
                        borderRadius:  '10px',
                        fontSize:      '13px',
                        fontWeight:    600,
                        fontFamily:    'Lato, sans-serif',
                        textDecoration:'none',
                        color:         isActive ? '#1a1a1a' : 'rgba(30,30,30,0.6)',
                        background:    isActive ? 'rgba(0,0,0,0.06)' : 'transparent',
                        transition:    'all 0.15s ease',
                        whiteSpace:    'nowrap',
                      })}
                    >
                      {link.label}
                      <ChevronDown
                        size={12}
                        style={{
                          transition: 'transform 0.2s ease',
                          transform:  activeDropdown === link.label ? 'rotate(180deg)' : 'rotate(0)',
                          opacity:    0.6,
                        }}
                      />
                    </NavLink>

                    {/* Dropdown */}
                    {activeDropdown === link.label && (
                      <div
                        style={{
                          position:            'absolute',
                          top:                 'calc(100% + 6px)',
                          right:               0,
                          width:               '210px',
                          background:          'rgba(255,255,255,0.98)',
                          backdropFilter:      'blur(24px)',
                          WebkitBackdropFilter:'blur(24px)',
                          borderRadius:        '16px',
                          border:              '1.5px solid rgba(0,0,0,0.07)',
                          boxShadow:           '0 20px 60px rgba(0,0,0,0.15)',
                          padding:             '8px',
                          zIndex:              9999,
                        }}
                        onMouseEnter={() => openDD(link.label)}
                        onMouseLeave={closeDD}
                      >
                        {link.children.map(child => (
                          <NavLink
                            key={child.to}
                            to={child.to}
                            style={({ isActive }) => ({
                              display:       'block',
                              padding:       '9px 14px',
                              borderRadius:  '10px',
                              fontSize:      '13px',
                              fontFamily:    'Lato, sans-serif',
                              fontWeight:    isActive ? 600 : 400,
                              textDecoration:'none',
                              color:         isActive ? '#1a1a1a' : 'rgba(30,30,30,0.65)',
                              background:    isActive ? 'rgba(201,168,76,0.10)' : 'transparent',
                              transition:    'all 0.12s ease',
                            })}
                            onMouseEnter={e => {
                              const el = e.currentTarget as HTMLElement
                              el.style.background = 'rgba(0,0,0,0.045)'
                              el.style.color = '#1a1a1a'
                            }}
                            onMouseLeave={e => {
                              const el = e.currentTarget as HTMLElement
                              el.style.background = 'transparent'
                              el.style.color = 'rgba(30,30,30,0.65)'
                            }}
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
                    style={({ isActive }) => ({
                      display:       'block',
                      padding:       '7px 12px',
                      borderRadius:  '10px',
                      fontSize:      '13px',
                      fontWeight:    link.emergency ? 700 : 600,
                      fontFamily:    'Lato, sans-serif',
                      textDecoration:'none',
                      whiteSpace:    'nowrap',
                      color:  link.emergency
                        ? (isActive ? '#fff' : '#dc2626')
                        : (isActive ? '#1a1a1a' : 'rgba(30,30,30,0.6)'),
                      background: link.emergency
                        ? (isActive ? '#dc2626' : 'transparent')
                        : (isActive ? 'rgba(0,0,0,0.06)' : 'transparent'),
                      transition: 'all 0.15s ease',
                    })}
                  >
                    {link.label}
                  </NavLink>
                )
              )}
            </div>

            {/* ── Divider ── */}
            <div
              className="hidden lg:block"
              style={{
                width:      '1px',
                height:     '28px',
                background: 'rgba(0,0,0,0.10)',
                margin:     '0 16px 0 12px',
                flexShrink: 0,
              }}
              aria-hidden="true"
            />

            {/* ── Phone + Book ── */}
            <div className="hidden lg:flex" style={{ alignItems: 'center', gap: '12px', flexShrink: 0 }}>
              <a
                href={`tel:${practice.contact.phoneRaw}`}
                style={{
                  display:        'flex',
                  alignItems:     'center',
                  gap:            '5px',
                  fontSize:       '12px',
                  fontWeight:     700,
                  fontFamily:     'Lato, sans-serif',
                  color:          'rgba(30,30,30,0.55)',
                  textDecoration: 'none',
                  whiteSpace:     'nowrap',
                  transition:     'color 0.15s ease',
                }}
              >
                <Phone size={13} />
                {practice.contact.phone}
              </a>

              <Link
                to="/contact"
                onClick={e => {
                  if (location.pathname === '/') {
                    e.preventDefault()
                    document.getElementById('appointment-form')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                style={{
                  display:        'flex',
                  alignItems:     'center',
                  gap:            '6px',
                  padding:        '9px 18px',
                  borderRadius:   '10px',
                  fontSize:       '12.5px',
                  fontWeight:     700,
                  fontFamily:     'Lato, sans-serif',
                  textDecoration: 'none',
                  color:          '#fff',
                  whiteSpace:     'nowrap',
                  background:     'linear-gradient(135deg,#c9a84c 0%,#a07830 100%)',
                  boxShadow:      '0 4px 16px rgba(201,168,76,0.4)',
                  transition:     'all 0.2s ease',
                }}
              >
                Book Appointment
              </Link>
            </div>

            {/* ── Mobile burger ── */}
            <button
              className="lg:hidden"
              style={{
                marginLeft:  'auto',
                padding:     '8px',
                borderRadius:'10px',
                border:      'none',
                background:  'transparent',
                cursor:      'pointer',
                color:       '#1a1a1a',
                display:     'flex',
                alignItems:  'center',
                justifyContent: 'center',
              }}
              onClick={() => setMobileOpen(o => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </nav>

          {/* ── Mobile drawer ── */}
          {mobileOpen && (
            <div
              style={{
                marginTop:           '8px',
                borderRadius:        '18px',
                background:          'rgba(255,255,255,0.97)',
                backdropFilter:      'blur(24px)',
                WebkitBackdropFilter:'blur(24px)',
                border:              '1.5px solid rgba(255,255,255,0.95)',
                boxShadow:           '0 20px 60px rgba(0,0,0,0.15)',
                overflow:            'hidden',
              }}
            >
              <div style={{ padding: '16px', maxHeight: '75vh', overflowY: 'auto' }}>
                {NAV.map(link => (
                  <div key={link.label}>
                    <NavLink
                      to={link.to}
                      style={({ isActive }) => ({
                        display:       'block',
                        padding:       '11px 16px',
                        borderRadius:  '12px',
                        fontSize:      '14px',
                        fontWeight:    600,
                        fontFamily:    'Lato, sans-serif',
                        textDecoration:'none',
                        marginBottom:  '2px',
                        color: link.emergency
                          ? '#dc2626'
                          : (isActive ? '#fff' : '#1a1a1a'),
                        background: link.emergency
                          ? 'transparent'
                          : (isActive ? '#1a1a1a' : 'transparent'),
                      })}
                    >
                      {link.label}
                    </NavLink>
                    {link.children && (
                      <div style={{ marginLeft: '16px', paddingLeft: '14px', borderLeft: '2px solid rgba(201,168,76,0.3)', marginBottom: '4px' }}>
                        {link.children.slice(1).map(c => (
                          <NavLink key={c.to} to={c.to} style={{ display: 'block', padding: '7px 10px', fontSize: '12px', fontFamily: 'Lato', textDecoration: 'none', color: 'rgba(30,30,30,0.6)', borderRadius: '8px' }}>
                            {c.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div style={{ borderTop: '1px solid rgba(0,0,0,0.07)', marginTop: '12px', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Link to="/contact" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', borderRadius: '12px', background: 'linear-gradient(135deg,#c9a84c,#a07830)', color: '#fff', fontFamily: 'Lato', fontWeight: 700, fontSize: '14px', textDecoration: 'none' }}>
                    Book Appointment
                  </Link>
                  <a href={`tel:${practice.contact.phoneRaw}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', borderRadius: '12px', border: '2px solid rgba(0,0,0,0.12)', color: '#1a1a1a', fontFamily: 'Lato', fontWeight: 700, fontSize: '14px', textDecoration: 'none' }}>
                    <Phone size={16} /> {practice.contact.phone}
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  )
}
