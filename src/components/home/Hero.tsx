import { useState } from 'react'
import { Phone, Calendar, CheckCircle, Star, MapPin, Send } from 'lucide-react'
import { practice } from '../../data/practice'

const features = [
  'Accepting New Patients — All Ages Welcome',
  'Same-Day Emergency Appointments',
  'Most PPO Insurance Plans Accepted',
  'CareCredit Financing Available',
  'Tracy Petry DDS & Dana Raspberry DDS',
  'Katy, TX Community Since Day One',
]

const serviceOptions = [
  'Dental Cleaning',
  'Dental Implants',
  'Teeth Whitening',
  'Crowns & Bridges',
  'Orthodontics',
  'Root Canal',
  'Emergency Dental',
  'Veneers',
  'Bonding',
  'Other / Not Sure',
]

type FormData = {
  name: string
  phone: string
  email: string
  service: string
  date: string
  patientType: string
}

export default function Hero() {
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    patientType: 'new',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    // Simulate submission
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1000)
  }

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1588776814546-ec7e70b8c3e5?w=1600&q=80"
          alt="Modern dental practice"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/40" />
      </div>

      <div className="relative wrap py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="text-white">
            {/* Location badge */}
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
              <MapPin size={14} className="text-gold" />
              Katy, TX 77450
            </div>

            <h1 className="display-hero text-white mb-5">
              Quality Dental Care{' '}
              <span className="text-gold">for the Whole Family</span>
            </h1>

            <p className="body-lg text-white/80 mb-6 max-w-lg">
              Welcome to TD Family Dentistry, PLLC — where every patient is treated with
              uncompromising excellence. Conveniently located in Katy, TX on Westheimer Pkwy.
            </p>

            {/* Feature list */}
            <ul className="space-y-2.5 mb-8">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-white/90">
                  <CheckCircle size={16} className="text-gold flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <a href="#booking-form" className="btn-gold">
                <Calendar size={16} />
                Book Appointment
              </a>
              <a href={`tel:${practice.contact.phoneRaw}`} className="btn-white">
                <Phone size={16} />
                {practice.contact.phone}
              </a>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-white/20">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={16} fill="#d4a017" stroke="none" />
                ))}
              </div>
              <span className="text-white/80 text-sm">
                <span className="font-bold text-white">{practice.google.rating}</span> from{' '}
                {practice.google.reviews}+ Google Reviews
              </span>
            </div>
          </div>

          {/* Right: Booking form */}
          <div id="booking-form">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 md:p-8 shadow-card-lg">
              {!submitted ? (
                <>
                  <div className="text-center mb-6">
                    <h2 className="font-display font-bold text-white text-xl mb-1">
                      Request an Appointment
                    </h2>
                    <p className="text-white/60 text-sm">
                      We'll confirm your slot within 1 business day.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="col-span-2 sm:col-span-1">
                        <label className="block text-xs font-semibold text-white/80 mb-1">
                          Full Name *
                        </label>
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="Your full name"
                          className="field-dark w-full"
                        />
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <label className="block text-xs font-semibold text-white/80 mb-1">
                          Phone *
                        </label>
                        <input
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          required
                          placeholder="(281) 000-0000"
                          className="field-dark w-full"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/80 mb-1">
                        Email Address
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="field-dark w-full"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/80 mb-1">
                        Service Needed *
                      </label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        required
                        className="field-dark w-full"
                      >
                        <option value="" disabled>
                          Select a service...
                        </option>
                        {serviceOptions.map((s) => (
                          <option key={s} value={s} className="text-ink bg-white">
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-white/80 mb-1">
                          Preferred Date
                        </label>
                        <input
                          name="date"
                          type="date"
                          value={form.date}
                          onChange={handleChange}
                          min={new Date().toISOString().split('T')[0]}
                          className="field-dark w-full"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/80 mb-1">
                          Patient Type
                        </label>
                        <select
                          name="patientType"
                          value={form.patientType}
                          onChange={handleChange}
                          className="field-dark w-full"
                        >
                          <option value="new" className="text-ink bg-white">
                            New Patient
                          </option>
                          <option value="existing" className="text-ink bg-white">
                            Existing Patient
                          </option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-gold w-full justify-center mt-2 disabled:opacity-70"
                    >
                      {submitting ? (
                        <>
                          <span className="animate-spin inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Request Appointment
                        </>
                      )}
                    </button>

                    <p className="text-white/40 text-xs text-center">
                      No spam. We only contact you about your appointment.
                    </p>
                  </form>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-green-400" />
                  </div>
                  <h3 className="font-display font-bold text-white text-xl mb-2">
                    Request Received!
                  </h3>
                  <p className="text-white/70 text-sm mb-6">
                    Thank you, {form.name}! We'll call you at {form.phone} to confirm your
                    appointment within 1 business day.
                  </p>
                  <a
                    href={`tel:${practice.contact.phoneRaw}`}
                    className="btn-gold w-full justify-center"
                  >
                    <Phone size={16} />
                    Or Call Now: {practice.contact.phone}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
