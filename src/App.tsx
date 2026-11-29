import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import FloatingUI from './components/layout/FloatingUI'
import Assistant from './components/ai/Assistant'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import TeamPage from './pages/TeamPage'
import ServicesPage from './pages/ServicesPage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import NewPatientsPage from './pages/NewPatientsPage'
import PricingPage from './pages/PricingPage'
import EmergencyPage from './pages/EmergencyPage'
import ReviewsPage from './pages/ReviewsPage'
import FAQsPage from './pages/FAQsPage'
import ContactPage from './pages/ContactPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'

function ScrollReset() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0 }) }, [pathname])
  return null
}

// Inner pages (not homepage) need top padding because the navbar is fixed
function InnerPage({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ paddingTop: '90px' }}>
      {children}
    </div>
  )
}

function AppShell() {
  return (
    <>
      <a href="#main-content" className="skip-nav">Skip to main content</a>
      <ScrollReset />
      <FloatingUI />

      {/* Fixed floating navbar — sits above everything */}
      <Navbar />

      <div id="main-content">
        <Routes>
          {/* Homepage: hero starts at top-0, navbar floats over it */}
          <Route path="/" element={<HomePage />} />

          {/* All other pages: padded so content isn't hidden behind floating nav */}
          <Route path="/about"           element={<InnerPage><AboutPage /></InnerPage>} />
          <Route path="/team"            element={<InnerPage><TeamPage /></InnerPage>} />
          <Route path="/services"        element={<InnerPage><ServicesPage /></InnerPage>} />
          <Route path="/services/:id"    element={<InnerPage><ServiceDetailPage /></InnerPage>} />
          <Route path="/new-patients"    element={<InnerPage><NewPatientsPage /></InnerPage>} />
          <Route path="/pricing"         element={<InnerPage><PricingPage /></InnerPage>} />
          <Route path="/emergency"       element={<InnerPage><EmergencyPage /></InnerPage>} />
          <Route path="/reviews"         element={<InnerPage><ReviewsPage /></InnerPage>} />
          <Route path="/faqs"            element={<InnerPage><FAQsPage /></InnerPage>} />
          <Route path="/contact"         element={<InnerPage><ContactPage /></InnerPage>} />
          <Route path="/privacy-policy"  element={<InnerPage><PrivacyPolicyPage /></InnerPage>} />
        </Routes>
      </div>

      <Footer />
      <Assistant />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
