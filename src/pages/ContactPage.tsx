import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Shield } from 'lucide-react'
import { practice } from '../data/practice'

type FormData = {
  name: string
  phone: string
  email: string
  subject: string
  message: string
  patientType: string
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({
    name: '', phone: '', email: '', subject: '', message: '', patientType: 'new',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1000)
  }

  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-gradient-to-br from-charcoal to-charcoal-dark text-white py-20 md:py-28">
        <div className="wrap text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/10 text-gold mb-5">
            Contact Us
          </span>
          <h1 className="display-lg text-white mb-5">Get in Touch</h1>
          <p className="text-white/70 text-base max-w-xl mx-auto">
            Whether you have a question or are ready to book, our friendly team is here to help.
            New patients are always welcome!
          </p>
        </div>
      </section>

      {/* 3 contact cards */}
      <section className="bg-white py-12">
        <div className="wrap">
          <div className="grid sm:grid-cols-3 gap-5">
            <a
              href={`tel:${practice.contact.phoneRaw}`}
              className="bg-charcoal text-white rounded-2xl p-6 hover:bg-charcoal-dark transition-colors text-center"
            >
              <Phone size={28} className="text-gold mx-auto mb-3" />
              <div className="font-display font-bold text-base mb-1">Call Us</div>
              <div className="text-white/80 text-sm">{practice.contact.phone}</div>
              <div className="text-white/50 text-xs mt-2">Mon–Sat during office hours</div>
            </a>
            <a
              href={`mailto:${practice.contact.email}`}
              className="bg-milk rounded-2xl p-6 hover:bg-gold/10 transition-colors text-center"
            >
              <Mail size={28} className="text-gold-dark mx-auto mb-3" />
              <div className="font-display font-bold text-charcoal text-base mb-1">Email Us</div>
              <div className="text-gray-text text-sm">{practice.contact.email}</div>
              <div className="text-gray-dark text-xs mt-2">We reply within 1 business day</div>
            </a>
            <a
              href={practice.address.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold-pale rounded-2xl p-6 hover:bg-gold/10 transition-colors text-center"
            >
              <MapPin size={28} className="text-gold-dark mx-auto mb-3" />
              <div className="font-display font-bold text-charcoal text-base mb-1">Visit Us</div>
              <div className="text-gray-text text-xs">{practice.address.street}</div>
              <div className="text-gray-text text-xs">{practice.address.city}, {practice.address.state} {practice.address.zip}</div>
            </a>
          </div>
        </div>
      </section>

      {/* Form + Hours */}
      <section className="section bg-gray-light">
        <div className="wrap">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Contact form */}
            <div className="lg:col-span-3 bg-white rounded-3xl p-8 shadow-card">
              <h2 className="font-display font-bold text-charcoal text-xl mb-2">Send Us a Message</h2>
              <p className="text-gray-text text-sm mb-6">Fill in the form and we'll get back to you within 1 business day.</p>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-charcoal mb-1">Full Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" className="field" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-charcoal mb-1">Phone *</label>
                      <input name="phone" type="tel" value={form.phone} onChange={handleChange} required placeholder="(281) 000-0000" className="field" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1">Email Address *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" className="field" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-charcoal mb-1">Subject</label>
                      <input name="subject" value={form.subject} onChange={handleChange} placeholder="Appointment, question..." className="field" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-charcoal mb-1">Patient Type</label>
                      <select name="patientType" value={form.patientType} onChange={handleChange} className="field">
                        <option value="new">New Patient</option>
                        <option value="existing">Existing Patient</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1">Message *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={(e) => handleChange(e)}
                      required
                      rows={4}
                      placeholder="Tell us how we can help..."
                      className="field resize-none"
                    />
                  </div>

                  {/* HIPAA notice */}
                  <div className="flex items-start gap-2 bg-yellow-50 rounded-lg p-3 text-xs text-yellow-800">
                    <Shield size={14} className="mt-0.5 flex-shrink-0 text-yellow-600" />
                    <span><strong>HIPAA Notice:</strong> Please do not include sensitive health or insurance information in this form. For medical matters, please call us directly.</span>
                  </div>

                  <button type="submit" disabled={submitting} className="btn-gold w-full justify-center disabled:opacity-70">
                    {submitting ? (
                      <><span className="animate-spin w-4 h-4 border-2 border-white/40 border-t-white rounded-full" /> Sending...</>
                    ) : (
                      <><Send size={15} /> Send Message</>
                    )}
                  </button>
                </form>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-green-500" />
                  </div>
                  <h3 className="font-display font-bold text-charcoal text-xl mb-2">Message Sent!</h3>
                  <p className="text-gray-text text-sm mb-5">
                    Thank you, {form.name}! We'll be in touch within 1 business day.
                  </p>
                  <a href={`tel:${practice.contact.phoneRaw}`} className="btn-dark">
                    <Phone size={15} /> Or Call: {practice.contact.phone}
                  </a>
                </div>
              )}
            </div>

            {/* Hours sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-card">
                <div className="flex items-center gap-2 mb-4">
                  <Clock size={18} className="text-gold-dark" />
                  <h3 className="font-display font-bold text-charcoal">Office Hours</h3>
                </div>
                <table className="w-full text-sm">
                  <tbody>
                    {practice.hours.map((h) => (
                      <tr key={h.day} className="border-b border-gray-mid last:border-0">
                        <td className="py-2.5 text-gray-text">{h.day}</td>
                        <td className={`py-2.5 text-right font-semibold ${h.closed ? 'text-red-500' : 'text-charcoal'}`}>
                          {h.closed ? 'Closed' : `${h.open} – ${h.close}`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-charcoal rounded-2xl p-6 text-white">
                <h3 className="font-display font-bold mb-3">Emergency Contact</h3>
                <p className="text-white/70 text-sm mb-4">
                  Dental emergency? Call us immediately — we have same-day slots reserved.
                </p>
                <a href={`tel:${practice.contact.phoneRaw}`} className="btn-gold w-full justify-center">
                  <Phone size={15} /> {practice.contact.phone}
                </a>
              </div>

              {/* Map placeholder */}
              <div className="bg-milk rounded-2xl overflow-hidden aspect-video flex items-center justify-center">
                <a
                  href={practice.address.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center p-6"
                >
                  <MapPin size={32} className="text-charcoal mx-auto mb-2" />
                  <div className="font-semibold text-charcoal text-sm">View on Google Maps</div>
                  <div className="text-gray-text text-xs mt-1">{practice.address.full}</div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
