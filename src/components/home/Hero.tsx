import { useState, useEffect, useRef } from 'react';
import { Phone, Calendar, CheckCircle, Star, MapPin, ArrowRight, Shield } from 'lucide-react';
import { practice } from '../../data/practice';

// ── The 5 professional associations from the original site ──────
const LOGOS = [
  {
    id: 'ada',
    abbr: 'ADA',
    full: 'American Dental Association',
    color: '#1a5276',
    bg: '#eaf2fb',
    ring: '#c9a84c',
    description: 'Member',
    icon: (
      <svg viewBox="0 0 60 60" className="w-10 h-10" aria-hidden="true">
        <circle cx="30" cy="30" r="28" fill="#1a5276" />
        <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle"
          fill="white" fontSize="17" fontFamily="Georgia, serif" fontWeight="bold">ADA</text>
      </svg>
    ),
  },
  {
    id: 'aacd',
    abbr: 'AACD',
    full: 'American Academy of Cosmetic Dentistry',
    color: '#145a32',
    bg: '#eafaf1',
    ring: '#27ae60',
    description: 'Member',
    icon: (
      <svg viewBox="0 0 60 60" className="w-10 h-10" aria-hidden="true">
        <circle cx="30" cy="30" r="28" fill="#145a32" />
        <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle"
          fill="white" fontSize="13" fontFamily="Georgia, serif" fontWeight="bold">AACD</text>
      </svg>
    ),
  },
  {
    id: 'aawd',
    abbr: 'AAWD',
    full: 'American Association of Women Dentists',
    color: '#6c3483',
    bg: '#f5eef8',
    ring: '#9b59b6',
    description: 'Member',
    icon: (
      <svg viewBox="0 0 60 60" className="w-10 h-10" aria-hidden="true">
        <circle cx="30" cy="30" r="28" fill="#6c3483" />
        <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle"
          fill="white" fontSize="12" fontFamily="Georgia, serif" fontWeight="bold">AAWD</text>
      </svg>
    ),
  },
  {
    id: 'agd',
    abbr: 'AGD',
    full: 'Academy of General Dentistry',
    color: '#2c2c2c',
    bg: '#eaf1fb',
    ring: '#2c2c2c',
    description: 'Member',
    icon: (
      <svg viewBox="0 0 60 60" className="w-10 h-10" aria-hidden="true">
        {/* Triangle / A shape */}
        <polygon points="30,6 56,52 4,52" fill="#2c2c2c" />
        <text x="50%" y="68%" dominantBaseline="middle" textAnchor="middle"
          fill="white" fontSize="12" fontFamily="Georgia, serif" fontWeight="bold">AGD</text>
      </svg>
    ),
  },
  {
    id: 'nda',
    abbr: 'NDA',
    full: 'National Dental Association',
    color: '#1a252f',
    bg: '#eaecee',
    ring: '#566573',
    description: 'Member',
    icon: (
      <svg viewBox="0 0 60 60" className="w-10 h-10" aria-hidden="true">
        <rect x="2" y="2" width="56" height="56" rx="4" fill="#1a252f" />
        <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle"
          fill="white" fontSize="14" fontFamily="Georgia, serif" fontWeight="bold">NDA</text>
      </svg>
    ),
  },
];

// ── Orbiting logo ring component ────────────────────────────────
function OrbitingLogos() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [angle, setAngle]     = useState(0);
  const rafRef = useRef<number>(0);
  const lastRef = useRef<number>(0);

  // Slow continuous rotation — pauses on hover
  useEffect(() => {
    const spin = (ts: number) => {
      if (!lastRef.current) lastRef.current = ts;
      const dt = ts - lastRef.current;
      lastRef.current = ts;
      if (!hovered) {
        setAngle(a => (a + dt * 0.012) % 360); // ~12°/s
      }
      rafRef.current = requestAnimationFrame(spin);
    };
    rafRef.current = requestAnimationFrame(spin);
    return () => cancelAnimationFrame(rafRef.current);
  }, [hovered]);

  const COUNT   = LOGOS.length;
  const RADIUS  = 130; // px from center to logo center

  return (
    <div className="relative mx-auto select-none" style={{ width: 340, height: 340 }}>

      {/* ── Outer decorative rings ── */}
      <div className="absolute inset-0 rounded-full border-2 border-dashed border-gray-200 opacity-50"
           style={{ top: 20, left: 20, right: 20, bottom: 20 }} aria-hidden="true"/>
      <div className="absolute inset-0 rounded-full border border-gray-100 opacity-40" aria-hidden="true"/>

      {/* ── Orbit path ── */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
        <circle
          cx="170" cy="170" r={RADIUS}
          fill="none" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="6 4"
        />
      </svg>

      {/* ── Centre hub ── */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          {/* Pulsing glow */}
          <div className="absolute inset-0 rounded-full bg-charcoal/8 animate-ping"
               style={{ animationDuration: '3s' }} aria-hidden="true"/>
          {/* Inner circle */}
          <div className="relative w-24 h-24 rounded-full bg-white shadow-lg border-2 border-gray-100
                          flex flex-col items-center justify-center text-center px-2">
            <svg viewBox="0 0 36 42" className="w-8 h-8 mb-1" aria-hidden="true">
              <path d="M18 2C11 2 5 7.5 5 15c0 5 2.2 9.5 5.5 12L13 36h2l1-5.5c.9 1.3 2.5 2.2 4.5 2.2s3.6-.9 4.5-2.2L26 36h2l2.5-9C31.8 24.5 31 20 31 15c0-7.5-6-13-13-13z"
                fill="#2c2c2c"/>
              <circle cx="13.5" cy="16" r="2" fill="#d4a017"/>
              <circle cx="22.5" cy="16" r="2" fill="#d4a017"/>
            </svg>
            <span className="font-display font-bold text-charcoal text-[9px] leading-tight">TD Family<br/>Dentistry</span>
          </div>
        </div>
      </div>

      {/* ── Orbiting logos ── */}
      {LOGOS.map((logo, i) => {
        const baseAngle = (i / COUNT) * 360;
        const totalAngle = baseAngle + angle;
        const rad = (totalAngle * Math.PI) / 180;
        const cx = 170 + RADIUS * Math.cos(rad);
        const cy = 170 + RADIUS * Math.sin(rad);
        const isHov = hovered === logo.id;

        return (
          <div
            key={logo.id}
            className="absolute transition-all duration-300 cursor-default"
            style={{
              left: cx - 28,
              top:  cy - 28,
              zIndex: isHov ? 20 : 10,
            }}
            onMouseEnter={() => setHovered(logo.id)}
            onMouseLeave={() => setHovered(null)}
            aria-label={logo.full}
          >
            {/* Logo circle */}
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center shadow-md
                         transition-all duration-300"
              style={{
                background:   isHov ? logo.color : '#ffffff',
                boxShadow:    isHov
                  ? `0 0 0 3px ${logo.ring}40, 0 8px 24px ${logo.ring}30`
                  : '0 2px 12px rgba(0,0,0,0.10)',
                transform:    isHov ? 'scale(1.3)' : 'scale(1)',
              }}
            >
              {/* Abbr text */}
              <span
                className="font-display font-bold text-xs tracking-tight leading-none text-center"
                style={{ color: isHov ? '#fff' : logo.color }}>
                {logo.abbr}
              </span>
            </div>

            {/* Tooltip on hover */}
            {isHov && (
              <div
                className="absolute z-30 w-44 bg-white rounded-xl shadow-lg border border-gray-100 p-3 text-left"
                style={{
                  // Position tooltip so it doesn't go off-screen
                  left:   cx < 170 ? 60 : 'auto',
                  right:  cx >= 170 ? 60 : 'auto',
                  top:    cy < 170 ? 20 : 'auto',
                  bottom: cy >= 170 ? 20 : 'auto',
                  transform: 'none',
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-4 h-4 rounded-full"
                       style={{ background: logo.color }} aria-hidden="true"/>
                  <span className="font-bold text-ink text-xs">{logo.abbr}</span>
                  <span className="ml-auto text-[10px] text-gray-text font-semibold uppercase tracking-wider">
                    {logo.description}
                  </span>
                </div>
                <p className="text-gray-text text-[11px] leading-snug">{logo.full}</p>
              </div>
            )}
          </div>
        );
      })}

      {/* ── "5 Memberships" label ── */}
      <div className="absolute -bottom-8 left-0 right-0 flex justify-center">
        <span className="inline-flex items-center gap-1.5 text-xs text-gray-dark font-semibold">
          <Shield size={12} className="text-charcoal" aria-hidden="true"/>
          5 Professional Memberships
        </span>
      </div>
    </div>
  );
}

// ── Main Hero ────────────────────────────────────────────────────
const serviceOptions = [
  'Dental Cleaning', 'Dental Implants', 'Teeth Whitening',
  'Crowns & Bridges', 'Orthodontics', 'Root Canal',
  'Emergency Dental', 'Veneers', 'Bonding', 'Other / Not Sure',
];

type FormData = {
  name: string; phone: string; email: string;
  service: string; date: string; patientType: string;
};

export default function Hero() {
  const [form, setForm] = useState<FormData>({
    name: '', phone: '', email: '',
    service: '', date: '', patientType: 'new',
  });
  const [submitted, setSubmitted] = useState(false);
  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* ══════════════════════════════════════════════════════════
          SECTION 1 — Pure milk-white hero, NO blue background
         ══════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #ffffff 0%, #fafaf8 50%, #f5f4f0 100%)' }}
        aria-label="Welcome to TD Family Dentistry"
        id="main-content"
      >
        {/* Subtle warm dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, #2c2c2c 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
          aria-hidden="true"
        />

        {/* Very light tooth watermark */}
        <div className="absolute -right-16 -top-16 opacity-[0.03] pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 200 240" className="w-72 h-80" fill="#2c2c2c">
            <path d="M100 10C65 10 30 38 30 80c0 25 10 48 25 60L68 200h14l6-32c4 7 12 12 22 12s18-5 22-12l6 32h14L165 140c15-12 25-35 25-60C190 38 135 10 100 10z"/>
          </svg>
        </div>

        <div className="wrap py-16 md:py-20">
          <div className="grid lg:grid-cols-[1fr_420px] gap-12 xl:gap-20 items-center">

            {/* ── LEFT: Text + orbiting logos ── */}
            <div>
              {/* Top pill */}
              <div className="inline-flex items-center gap-2 bg-charcoal/5 border border-charcoal/10
                              rounded-full px-4 py-1.5 text-xs font-bold text-charcoal mb-6
                              uppercase tracking-widest">
                <MapPin size={12} className="text-gold" aria-hidden="true"/>
                Katy, TX · Westheimer Pkwy
              </div>

              {/* Headline — dark, clean, NO blue text */}
              <h1 className="font-display font-bold text-ink leading-tight tracking-tight mb-5"
                  style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)' }}>
                Uncompromising<br />
                <span style={{
                  background: 'linear-gradient(90deg, #2c2c2c 30%, #d4a017 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  Excellence
                </span>{' '}
                in<br />
                Family Dentistry.
              </h1>

              <p className="text-gray-text text-base sm:text-lg leading-relaxed max-w-lg mb-7">
                Welcome to TD Family Dentistry, PLLC — a practice dedicated to providing
                quality dental care in a caring and comfortable environment for every member
                of your family in Katy, TX.
              </p>

              {/* Feature checks */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 mb-8">
                {[
                  'Accepting New Patients',
                  'Same-Day Emergencies',
                  'Most PPO Insurance',
                  'CareCredit Available',
                  'Tracy Petry DDS',
                  'Dana Raspberry DDS',
                ].map(f => (
                  <div key={f} className="flex items-center gap-2 text-sm text-ink font-medium">
                    <CheckCircle size={15} className="text-gold flex-shrink-0" aria-hidden="true"/>
                    {f}
                  </div>
                ))}
              </div>

              {/* CTA row */}
              <div className="flex flex-wrap gap-3 mb-10">
                <a href="#appointment-form"
                  onClick={e => {
                    e.preventDefault();
                    document.getElementById('appointment-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-gold">
                  <Calendar size={15} aria-hidden="true"/>
                  Request Appointment
                </a>
                <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline">
                  <Phone size={15} aria-hidden="true"/>
                  {practice.contact.phone}
                </a>
              </div>

              {/* Star rating */}
              <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
                <div className="flex" aria-label={`${practice.google.rating} out of 5 stars`}>
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={16} fill="#d4a017" stroke="none" aria-hidden="true"/>
                  ))}
                </div>
                <span className="text-gray-text text-sm">
                  <strong className="text-ink">{practice.google.rating}</strong>{' '}
                  from {practice.google.reviews}+ Google Reviews
                </span>
              </div>
            </div>

            {/* ── RIGHT: Orbiting logos — the creative centrepiece ── */}
            <div className="flex flex-col items-center gap-10">
              {/* Title above */}
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-dark mb-1">
                  Proud Member of
                </p>
                <div className="w-8 h-0.5 bg-gold mx-auto" aria-hidden="true"/>
              </div>

              {/* The orbiting ring */}
              <OrbitingLogos />

              {/* Legend below — 5 pills */}
              <div className="flex flex-wrap justify-center gap-2 mt-10">
                {LOGOS.map(logo => (
                  <div
                    key={logo.id}
                    className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider
                               px-3 py-1.5 rounded-full border transition-all duration-200
                               hover:scale-105 cursor-default"
                    style={{
                      borderColor: `${logo.ring}30`,
                      background: logo.bg,
                      color: logo.color,
                    }}
                    title={logo.full}
                  >
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: logo.color }}
                      aria-hidden="true"
                    />
                    {logo.abbr}
                  </div>
                ))}
              </div>

              {/* Accepting patients badge */}
              <div className="flex items-center gap-3 bg-white border border-gray-100
                              rounded-2xl px-5 py-3 shadow-card mt-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse flex-shrink-0"
                      aria-hidden="true"/>
                <div>
                  <p className="font-bold text-ink text-xs">Now Accepting New Patients!</p>
                  <p className="text-gray-dark text-xs">22167 Westheimer Pkwy, Katy TX 77450</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 2 — Appointment form, below hero, clean white
         ══════════════════════════════════════════════════════════ */}
      <section
        id="appointment-form"
        className="py-16 md:py-20 border-t border-gray-100"
        style={{ background: '#fafaf8' }}
        aria-labelledby="appt-heading"
      >
        <div className="wrap">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-start">

            {/* Left — why book */}
            <div className="lg:sticky lg:top-28">
              <span className="tag-gold mb-4 inline-flex">
                <Calendar size={12} aria-hidden="true"/>
                Easy Scheduling
              </span>
              <h2 id="appt-heading" className="font-display font-bold text-ink text-3xl sm:text-4xl mb-4">
                Request Your<br/>Appointment
              </h2>
              <div className="w-10 h-1 bg-gold rounded mb-5" aria-hidden="true"/>
              <p className="text-gray-text leading-relaxed mb-7">
                Fill out the form and our team will contact you within one business day to confirm
                your appointment time. Can't wait? Call us directly:
              </p>
              <a href={`tel:${practice.contact.phoneRaw}`}
                 className="btn-dark inline-flex mb-8">
                <Phone size={15} aria-hidden="true"/>
                {practice.contact.phone}
              </a>

              {/* Process steps */}
              <div className="space-y-5">
                {[
                  { n: '1', t: 'Fill out the form', d: 'Takes less than 2 minutes.' },
                  { n: '2', t: 'We confirm your slot', d: 'Within 1 business day.' },
                  { n: '3', t: 'Your appointment', d: 'Arrive and we do the rest.' },
                ].map(s => (
                  <div key={s.n} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-charcoal text-white flex items-center justify-center
                                    font-bold text-sm flex-shrink-0">
                      {s.n}
                    </div>
                    <div>
                      <p className="font-semibold text-ink text-sm">{s.t}</p>
                      <p className="text-gray-dark text-xs mt-0.5">{s.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — the actual form */}
            <div className="bg-white rounded-3xl shadow-card-lg border border-gray-100 p-8">
              {!submitted ? (
                <>
                  <div className="mb-6">
                    <h3 className="font-display font-bold text-ink text-xl">Your Information</h3>
                    <p className="text-gray-dark text-sm mt-1">
                      All fields marked * are required.
                    </p>
                  </div>

                  <form onSubmit={submit} className="space-y-4" aria-label="Appointment request form">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2 sm:col-span-1">
                        <label htmlFor="appt-name"
                          className="block text-xs font-bold text-ink uppercase tracking-wider mb-1.5">
                          Full Name *
                        </label>
                        <input id="appt-name" name="name" type="text" required
                          value={form.name} onChange={change}
                          placeholder="Your full name" className="field"/>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <label htmlFor="appt-phone"
                          className="block text-xs font-bold text-ink uppercase tracking-wider mb-1.5">
                          Phone *
                        </label>
                        <input id="appt-phone" name="phone" type="tel" required
                          value={form.phone} onChange={change}
                          placeholder="(281) 000-0000" className="field"/>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="appt-email"
                        className="block text-xs font-bold text-ink uppercase tracking-wider mb-1.5">
                        Email Address
                      </label>
                      <input id="appt-email" name="email" type="email"
                        value={form.email} onChange={change}
                        placeholder="your@email.com" className="field"/>
                    </div>

                    <div>
                      <label htmlFor="appt-service"
                        className="block text-xs font-bold text-ink uppercase tracking-wider mb-1.5">
                        Service Needed *
                      </label>
                      <select id="appt-service" name="service" required
                        value={form.service} onChange={change} className="field cursor-pointer">
                        <option value="" disabled>Select a service...</option>
                        {serviceOptions.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="appt-date"
                          className="block text-xs font-bold text-ink uppercase tracking-wider mb-1.5">
                          Preferred Date
                        </label>
                        <input id="appt-date" name="date" type="date"
                          value={form.date} onChange={change}
                          min={new Date().toISOString().split('T')[0]} className="field"/>
                      </div>
                      <div>
                        <label htmlFor="appt-type"
                          className="block text-xs font-bold text-ink uppercase tracking-wider mb-1.5">
                          Patient Type
                        </label>
                        <select id="appt-type" name="patientType"
                          value={form.patientType} onChange={change}
                          className="field cursor-pointer">
                          <option value="new">New Patient</option>
                          <option value="existing">Existing Patient</option>
                        </select>
                      </div>
                    </div>

                    <button type="submit" className="btn-gold w-full justify-center mt-2 py-4">
                      <ArrowRight size={16} aria-hidden="true"/>
                      Request Appointment
                    </button>

                    <p className="text-gray-dark text-xs text-center leading-tight">
                      By submitting you agree to our{' '}
                      <a href="/privacy-policy" className="underline hover:text-charcoal transition-colors">
                        Privacy Policy
                      </a>.
                      We will never share your information.
                    </p>
                  </form>
                </>
              ) : (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-green-500" aria-hidden="true"/>
                  </div>
                  <h3 className="font-display font-bold text-ink text-xl mb-2">Request Received!</h3>
                  <p className="text-gray-text text-sm mb-6">
                    Thank you, <strong>{form.name}</strong>! We'll call you at <strong>{form.phone}</strong>{' '}
                    within 1 business day to confirm.
                  </p>
                  <a href={`tel:${practice.contact.phoneRaw}`} className="btn-gold">
                    <Phone size={15} aria-hidden="true"/>
                    Call Now: {practice.contact.phone}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
