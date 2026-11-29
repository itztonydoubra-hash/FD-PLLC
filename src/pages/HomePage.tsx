import EmergencyStrip from '../components/home/EmergencyStrip'
import Hero from '../components/home/Hero'
import AboutSection from '../components/home/AboutSection'
import ServicesPreview from '../components/home/ServicesPreview'
import TeamPreview from '../components/home/TeamPreview'
import TestimonialsSection from '../components/home/TestimonialsSection'
import WhyChooseUs from '../components/home/WhyChooseUs'
import FAQPreview from '../components/home/FAQPreview'
import BookingCTA from '../components/home/BookingCTA'
import AppointmentForm from '../components/home/AppointmentForm'

export default function HomePage() {
  return (
    <main>
      <EmergencyStrip />
      <Hero />
      <AboutSection />
      <ServicesPreview />
      <TeamPreview />
      <TestimonialsSection />
      <WhyChooseUs />
      <FAQPreview />
      <BookingCTA />
      {/* ── Appointment form is THE LAST section before footer ── */}
      <AppointmentForm />
    </main>
  )
}
