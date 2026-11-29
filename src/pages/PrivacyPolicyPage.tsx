import { Shield } from 'lucide-react'

const sections = [
  {
    title: '1. Information We Collect',
    content: `We collect information you provide directly to us, such as when you request an appointment, complete forms, or contact us. This may include your name, address, phone number, email address, date of birth, and health information necessary for providing dental services.\n\nWe also collect information automatically when you visit our website, including IP address, browser type, and pages viewed, through the use of cookies and similar technologies.`,
  },
  {
    title: '2. How We Use Your Information',
    content: `We use the information we collect to: provide and improve dental services; schedule and confirm appointments; communicate with you about your care; process insurance claims and payments; comply with legal and regulatory obligations; and send appointment reminders and health information (with your consent).`,
  },
  {
    title: '3. Protected Health Information (HIPAA)',
    content: `As a dental practice, we are subject to the Health Insurance Portability and Accountability Act (HIPAA). We maintain a separate Notice of Privacy Practices (NPP) that describes in detail how we may use and disclose your protected health information (PHI). A copy of our NPP is available at our office and upon request.\n\nYour PHI is used only for treatment, payment, and healthcare operations as permitted by HIPAA, and is shared with third parties only as required by law or with your explicit authorisation.`,
  },
  {
    title: '4. Information Sharing',
    content: `We do not sell, trade, or rent your personal information to third parties. We may share your information with: healthcare providers involved in your treatment; insurance companies for billing purposes; service providers who assist us in operating our website and practice (under confidentiality agreements); and law enforcement or regulatory authorities when required by law.`,
  },
  {
    title: '5. Data Security',
    content: `We implement appropriate technical and organisational security measures to protect your personal and health information against unauthorised access, disclosure, alteration, or destruction. These measures include encrypted data transmission, secure storage systems, and staff training on privacy practices.`,
  },
  {
    title: '6. Website Cookies',
    content: `Our website uses cookies to improve your browsing experience and analyse site traffic. By continuing to use our website, you consent to the use of cookies. You can control cookie settings through your browser. Some cookies are essential for website functionality and cannot be disabled.`,
  },
  {
    title: '7. Children\'s Privacy',
    content: `We provide dental services to patients of all ages, including children. When collecting information about minor patients, we obtain consent from a parent or legal guardian as required by HIPAA and applicable law. We do not knowingly collect personal information from children through our website without verifiable parental consent.`,
  },
  {
    title: '8. Your Rights',
    content: `You have the right to: access and receive a copy of your health information; request corrections to inaccurate information; request restrictions on certain uses and disclosures; request confidential communications; receive an accounting of disclosures; and file a complaint if you believe your privacy rights have been violated.\n\nTo exercise these rights, please contact us at the address below.`,
  },
  {
    title: '9. Contact Us',
    content: `If you have questions about this Privacy Policy or our privacy practices, please contact:\n\nTD Family Dentistry, PLLC\n22167 Westheimer Pkwy Ste 110\nKaty, TX 77450\nPhone: (281) 829-7887\nEmail: info@tdfamilydentistry.com`,
  },
  {
    title: '10. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on our website with an updated effective date. Your continued use of our services after any changes constitutes your acceptance of the revised policy.`,
  },
]

export default function PrivacyPolicyPage() {
  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-gradient-to-br from-charcoal to-charcoal-dark text-white py-16 md:py-24">
        <div className="wrap text-center">
          <Shield size={40} className="text-gold mx-auto mb-4" />
          <h1 className="display-lg text-white mb-4">Privacy Policy</h1>
          <p className="text-white/70 text-sm max-w-xl mx-auto">
            TD Family Dentistry, PLLC — Last updated: January 2025
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section bg-white">
        <div className="wrap-sm">
          <div className="bg-milk rounded-2xl p-5 mb-8 text-sm text-charcoal">
            <strong>HIPAA Notice:</strong> As a dental practice, TD Family Dentistry, PLLC is a covered entity under the Health Insurance Portability and Accountability Act (HIPAA). Your protected health information is handled in accordance with HIPAA regulations and our separate Notice of Privacy Practices.
          </div>

          <div className="prose max-w-none space-y-8">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-display font-bold text-charcoal text-lg mb-3">{section.title}</h2>
                {section.content.split('\n\n').map((para, i) => (
                  <p key={i} className="text-gray-text text-sm leading-relaxed mb-3">{para}</p>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-10 bg-charcoal rounded-2xl p-6 text-white text-center">
            <Shield size={24} className="text-gold mx-auto mb-3" />
            <p className="text-sm text-white/80">
              TD Family Dentistry, PLLC is regulated by the Texas State Board of Dental Examiners (TSBDE) and complies with all applicable federal and state privacy laws, including HIPAA.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
