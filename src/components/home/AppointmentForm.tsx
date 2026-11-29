import { useState } from 'react';
import { Phone, Calendar, CheckCircle, ArrowRight } from 'lucide-react';
import { practice } from '../../data/practice';

const serviceOptions = [
  'Dental Cleaning', 'Dental Implants', 'Teeth Whitening',
  'Crowns & Bridges', 'Orthodontics', 'Root Canal',
  'Emergency Dental', 'Veneers', 'Bonding', 'Other / Not Sure',
];

type FormData = {
  name: string; phone: string; email: string;
  service: string; date: string; patientType: string;
};

export default function AppointmentForm() {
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
    <section
      id="appointment-form"
      className="border-t border-milk-border"
      style={{ background: 'linear-gradient(180deg, #fafaf8 0%, #ffffff 100%)' }}
      aria-labelledby="appt-heading"
    >
      <div className="wrap py-20 md:py-28">

        {/* Section header */}
        <div className="text-center mb-14">
          <span className="tag-gold mb-4 inline-flex">
            <Calendar size={12} aria-hidden="true" />
            Easy Scheduling
          </span>
          <h2 id="appt-heading"
              className="font-display font-bold text-ink text-3xl sm:text-4xl lg:text-5xl mt-3 mb-4">
            Request Your Appointment
          </h2>
          <div className="w-12 h-1 bg-gold rounded mx-auto mb-4" aria-hidden="true" />
          <p className="text-charcoal-mid text-base max-w-xl mx-auto">
            Fill in the form below and our team will contact you within one business day
            to confirm your appointment. Can't wait?{' '}
            <a href={`tel:${practice.contact.phoneRaw}`}
               className="text-gold-dark font-semibold hover:underline">
              Call us directly.
            </a>
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-[380px_1fr] gap-12 items-start max-w-5xl mx-auto">

          {/* LEFT — sticky info panel */}
          <div className="lg:sticky lg:top-28 space-y-6">

            {/* Call card */}
            <div className="bg-white rounded-3xl border border-milk-border shadow-card p-6">
              <h3 className="font-display font-bold text-ink text-lg mb-1">Prefer to call?</h3>
              <p className="text-charcoal-mid text-sm mb-4">
                Our friendly team is here to help. Call us during office hours:
              </p>
              <a href={`tel:${practice.contact.phoneRaw}`}
                 className="btn-dark w-full justify-center">
                <Phone size={15} aria-hidden="true" />
                {practice.contact.phone}
              </a>
            </div>

            {/* Process steps */}
            <div className="bg-white rounded-3xl border border-milk-border shadow-card p-6">
              <h3 className="font-display font-bold text-ink text-base mb-5">How it works</h3>
              <div className="space-y-5">
                {[
                  { n: '1', t: 'Fill out the form',     d: 'Takes less than 2 minutes.' },
                  { n: '2', t: 'We confirm your slot',  d: 'Within 1 business day.'     },
                  { n: '3', t: 'Your appointment',      d: 'Arrive and we do the rest.' },
                ].map(s => (
                  <div key={s.n} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-charcoal text-white
                                    flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {s.n}
                    </div>
                    <div>
                      <p className="font-semibold text-ink text-sm">{s.t}</p>
                      <p className="text-charcoal-mid text-xs mt-0.5">{s.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Office hours */}
            <div className="bg-milk rounded-3xl border border-milk-border p-6">
              <h3 className="font-display font-bold text-ink text-base mb-4">Office Hours</h3>
              <div className="space-y-1.5">
                {practice.hours.map(h => (
                  <div key={h.day}
                       className={`flex justify-between text-sm ${h.closed ? 'text-charcoal-mid' : 'text-ink'}`}>
                    <span className="font-medium">{h.day}</span>
                    <span className={h.closed ? 'italic' : 'font-semibold'}>
                      {h.closed ? 'Closed' : `${h.open} – ${h.close}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — the form */}
          <div className="bg-white rounded-3xl border border-milk-border shadow-warm-lg p-8 md:p-10">
            {!submitted ? (
              <>
                <div className="mb-7">
                  <h3 className="font-display font-bold text-ink text-2xl">Your Information</h3>
                  <p className="text-charcoal-mid text-sm mt-1">
                    Fields marked <span className="text-gold-dark font-bold">*</span> are required.
                  </p>
                </div>

                <form onSubmit={submit} className="space-y-5" aria-label="Appointment request form">
                  {/* Name + Phone */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 sm:col-span-1">
                      <label htmlFor="appt-name"
                             className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-2">
                        Full Name <span className="text-gold-dark">*</span>
                      </label>
                      <input id="appt-name" name="name" type="text" required
                             value={form.name} onChange={change}
                             placeholder="Your full name" className="field" />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label htmlFor="appt-phone"
                             className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-2">
                        Phone <span className="text-gold-dark">*</span>
                      </label>
                      <input id="appt-phone" name="phone" type="tel" required
                             value={form.phone} onChange={change}
                             placeholder="(281) 000-0000" className="field" />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="appt-email"
                           className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <input id="appt-email" name="email" type="email"
                           value={form.email} onChange={change}
                           placeholder="your@email.com" className="field" />
                  </div>

                  {/* Service */}
                  <div>
                    <label htmlFor="appt-service"
                           className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-2">
                      Service Needed <span className="text-gold-dark">*</span>
                    </label>
                    <select id="appt-service" name="service" required
                            value={form.service} onChange={change}
                            className="field cursor-pointer">
                      <option value="" disabled>Select a service...</option>
                      {serviceOptions.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  {/* Date + Patient type */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="appt-date"
                             className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-2">
                        Preferred Date
                      </label>
                      <input id="appt-date" name="date" type="date"
                             value={form.date} onChange={change}
                             min={new Date().toISOString().split('T')[0]}
                             className="field" />
                    </div>
                    <div>
                      <label htmlFor="appt-type"
                             className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-2">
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

                  {/* Submit */}
                  <button type="submit" className="btn-gold w-full justify-center py-4 mt-2 text-base">
                    <ArrowRight size={18} aria-hidden="true" />
                    Request Appointment
                  </button>

                  <p className="text-charcoal-mid text-xs text-center leading-tight">
                    By submitting you agree to our{' '}
                    <a href="/privacy-policy"
                       className="underline hover:text-charcoal transition-colors">
                      Privacy Policy
                    </a>.
                    We will never share your information.
                  </p>
                </form>
              </>
            ) : (
              <div className="text-center py-14">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle size={40} className="text-green-500" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-ink text-2xl mb-2">
                  Request Received!
                </h3>
                <p className="text-charcoal-mid text-base mb-7">
                  Thank you, <strong className="text-ink">{form.name}</strong>!{' '}
                  We'll call you at <strong className="text-ink">{form.phone}</strong>{' '}
                  within one business day to confirm your appointment.
                </p>
                <a href={`tel:${practice.contact.phoneRaw}`} className="btn-gold">
                  <Phone size={15} aria-hidden="true" />
                  Call Now: {practice.contact.phone}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
