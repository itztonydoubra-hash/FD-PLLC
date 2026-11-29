export const practice = {
  name: 'TD Family Dentistry, PLLC',
  shortName: 'TD Family Dentistry',
  tagline: 'Uncompromising Excellence in Family Dentistry',
  address: {
    street: '22167 Westheimer Pkwy Ste 110',
    city: 'Katy',
    state: 'TX',
    zip: '77450',
    full: '22167 Westheimer Pkwy Ste 110, Katy, TX 77450',
    mapsLink: 'https://maps.google.com/?q=22167+Westheimer+Pkwy+Ste+110+Katy+TX+77450',
    mapsEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3463!2d-95.753!3d29.732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640e3b5e5e5e5e5%3A0x1!2s22167+Westheimer+Pkwy%2C+Katy%2C+TX+77450!5e0!3m2!1sen!2sus!4v1',
  },
  contact: {
    phone: '(281) 829-7887',
    phoneRaw: '+12818297887',
    email: 'info@tdfamilydentistry.com',
    sms: '+12818297887',
    emergencyPhone: '(281) 829-7887',
  },
  hours: [
    { day: 'Monday',    open: '9:00 AM', close: '5:00 PM', closed: false },
    { day: 'Tuesday',   open: '9:00 AM', close: '5:00 PM', closed: false },
    { day: 'Wednesday', open: '9:00 AM', close: '5:00 PM', closed: false },
    { day: 'Thursday',  open: '11:00 AM', close: '7:00 PM', closed: false },
    { day: 'Friday',    open: '8:00 AM', close: '1:00 PM', closed: false },
    { day: 'Saturday',  open: '9:00 AM', close: '2:00 PM', closed: false },
    { day: 'Sunday',    open: '', close: '', closed: true },
  ],
  mission:
    'Our practice is working together to realize a shared vision of uncompromising excellence in dentistry. To fulfill this mission, we are committed to: Listening to those we are privileged to serve. Earning the trust and respect of patients, profession and community. Exceeding your expectations. Ensuring a creative, challenging and compassionate professional environment. Striving for continuous improvement at all levels.',
  commitments: [
    'Listening to those we are privileged to serve',
    'Earning the trust and respect of patients, profession and community',
    'Exceeding your expectations at every visit',
    'Ensuring a creative, challenging and compassionate professional environment',
    'Striving for continuous improvement at all levels',
  ],
  insurance: {
    accepts: true,
    plans: [
      '[PLACEHOLDER: Contact office for full list of accepted plans]',
      'Most PPO Plans Accepted',
      'Delta Dental',
      'Cigna',
      'Aetna',
      'BlueCross BlueShield',
      'MetLife',
      'United Concordia',
      'CareCredit Financing Available',
    ],
  },
  financing: {
    available: true,
    providers: ['CareCredit'],
  },
  google: {
    rating: 4.8,
    reviews: 89,
    link: 'https://g.page/[PLACEHOLDER]/review',
  },
  social: {
    facebook: 'https://facebook.com/[PLACEHOLDER]',
    instagram: 'https://instagram.com/[PLACEHOLDER]',
  },
}

export type TeamMember = {
  id: string
  name: string
  title: string
  role: string
  license?: string
  bio: string
  specialties: string[]
  img: string
  placeholder?: boolean
}

export const team: TeamMember[] = [
  {
    id: 'tracy-petry',
    name: 'Tracy Petry, DDS',
    title: 'DDS',
    role: 'Principal Dentist',
    license: '[TX License — PLACEHOLDER: to be provided by Dr. Petry]',
    bio: 'Bio Coming Soon — to be provided by Dr. Petry',
    specialties: ['Family Dentistry', 'Cosmetic Dentistry', 'Implants'],
    img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80',
    placeholder: false,
  },
  {
    id: 'dana-raspberry',
    name: 'Dana Raspberry, DDS',
    title: 'DDS',
    role: 'Associate Dentist',
    license: '[TX License — PLACEHOLDER: to be provided by Dr. Raspberry]',
    bio: 'Bio Coming Soon — to be provided by Dr. Raspberry',
    specialties: ['General Dentistry', 'Orthodontics', 'Preventive Care'],
    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80',
    placeholder: false,
  },
  {
    id: 'hygienist-placeholder',
    name: '[Team Member Name]',
    title: 'RDH',
    role: 'Dental Hygienist',
    bio: 'PLACEHOLDER — Team member bio to be added by the practice',
    specialties: ['Preventive Care', 'Periodontal Therapy', 'Patient Education'],
    img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80',
    placeholder: true,
  },
  {
    id: 'office-manager-placeholder',
    name: '[Office Manager Name]',
    title: '',
    role: 'Office Manager',
    bio: 'PLACEHOLDER — Team member bio to be added by the practice',
    specialties: ['Patient Coordination', 'Insurance & Billing', 'Practice Management'],
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    placeholder: true,
  },
]

export type Testimonial = {
  id: string
  name: string
  location: string
  rating: number
  text: string
  treatment: string
  date: string
  placeholder: boolean
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: '[Patient Name — PLACEHOLDER]',
    location: 'Katy, TX',
    rating: 5,
    text: '[PLACEHOLDER: Real patient review to be added with patient consent. Example: "The team at TD Family Dentistry made me feel so welcome. Dr. Petry was gentle, thorough, and answered all my questions. Best dental experience I have ever had!"]',
    treatment: 'Dental Cleaning',
    date: '2024-11',
    placeholder: true,
  },
  {
    id: 't2',
    name: '[Patient Name — PLACEHOLDER]',
    location: 'Cinco Ranch, TX',
    rating: 5,
    text: '[PLACEHOLDER: Real patient review to be added with patient consent. Example: "Dr. Raspberry is amazing with my kids. They actually look forward to going to the dentist now. Highly recommend this practice to any family in Katy!"]',
    treatment: 'Family Dentistry',
    date: '2024-10',
    placeholder: true,
  },
  {
    id: 't3',
    name: '[Patient Name — PLACEHOLDER]',
    location: 'Sugar Land, TX',
    rating: 5,
    text: '[PLACEHOLDER: Real patient review to be added with patient consent. Example: "I needed a crown urgently and they got me in the same day. The whole process was painless and the crown looks perfect. Thank you TD Family Dentistry!"]',
    treatment: 'Crown & Bridge',
    date: '2024-09',
    placeholder: true,
  },
  {
    id: 't4',
    name: '[Patient Name — PLACEHOLDER]',
    location: 'Richmond, TX',
    rating: 5,
    text: '[PLACEHOLDER: Real patient review to be added with patient consent. Example: "I had been avoiding the dentist for years due to anxiety. The team here was so patient and understanding. Got my teeth whitened and I could not be happier!"]',
    treatment: 'Teeth Whitening',
    date: '2024-08',
    placeholder: true,
  },
  {
    id: 't5',
    name: '[Patient Name — PLACEHOLDER]',
    location: 'Fulshear, TX',
    rating: 5,
    text: '[PLACEHOLDER: Real patient review to be added with patient consent. Example: "Had dental implant surgery here and the whole journey from consultation to final crown was seamless. Dr. Petry is a true professional. Worth every penny!"]',
    treatment: 'Dental Implants',
    date: '2024-07',
    placeholder: true,
  },
  {
    id: 't6',
    name: '[Patient Name — PLACEHOLDER]',
    location: 'Missouri City, TX',
    rating: 5,
    text: '[PLACEHOLDER: Real patient review to be added with patient consent. Example: "Switched to TD Family Dentistry after moving to the area and could not be happier. Modern office, friendly staff, and excellent care. This is our family dentist for life!"]',
    treatment: 'General Dentistry',
    date: '2024-06',
    placeholder: true,
  },
]

export type FAQ = {
  id: string
  question: string
  answer: string
  category: string
}

export const faqs: FAQ[] = [
  {
    id: 'faq1',
    category: 'New Patients',
    question: 'Are you accepting new patients?',
    answer:
      'Yes! TD Family Dentistry, PLLC is actively welcoming new patients of all ages in Katy, TX and the surrounding communities including Cinco Ranch, Sugar Land, Richmond, Fulshear, and Missouri City. We\'d love to be your family\'s dental home. Call us at (281) 829-7887 or use our online booking form to schedule your first appointment.',
  },
  {
    id: 'faq2',
    category: 'Appointments',
    question: 'How do I book an appointment?',
    answer:
      'You can book an appointment three ways: (1) Call us directly at (281) 829-7887 during office hours, (2) Use the online booking form on our website available 24/7, or (3) Send us an email at info@tdfamilydentistry.com. For dental emergencies, please call us directly so we can prioritise same-day care.',
  },
  {
    id: 'faq3',
    category: 'Insurance & Payment',
    question: 'What insurance plans do you accept?',
    answer:
      'We accept most PPO dental insurance plans. [PLACEHOLDER: Please contact our office at (281) 829-7887 for a full and current list of accepted insurance plans.] Our team is happy to verify your benefits before your appointment so you know exactly what to expect.',
  },
  {
    id: 'faq4',
    category: 'Insurance & Payment',
    question: 'What if I don\'t have dental insurance?',
    answer:
      'No insurance? No problem. We accept CareCredit financing, which allows you to split treatment costs into manageable monthly payments — often with 0% interest promotional periods. We also offer flexible in-house payment plan options. Please speak with our front desk team to discuss the best option for your budget.',
  },
  {
    id: 'faq5',
    category: 'Emergencies',
    question: 'Do you offer emergency dental appointments?',
    answer:
      'Yes — dental emergencies are a priority at TD Family Dentistry. We reserve same-day appointment slots for urgent dental needs including severe tooth pain, knocked-out teeth, broken teeth, lost fillings or crowns, dental abscesses, and swelling. Call (281) 829-7887 as early in the day as possible. If you are experiencing a life-threatening emergency, please call 911 or visit your nearest emergency room.',
  },
  {
    id: 'faq6',
    category: 'New Patients',
    question: 'What should I bring to my first visit?',
    answer:
      'Please bring: (1) A valid government-issued photo ID, (2) Your dental insurance card(s), (3) A list of any current medications and medical conditions, (4) Any dental X-rays from your previous dentist if available, and (5) Any completed new patient forms (available on our website). Arriving 10–15 minutes early helps us get you started on time.',
  },
  {
    id: 'faq7',
    category: 'General',
    question: 'Do you treat children?',
    answer:
      'Absolutely! We are a family dental practice and welcome patients of all ages, from young children through to seniors. We recommend bringing children in for their first dental visit around age 1 or when their first tooth appears. Early dental visits help build positive habits and catch any developing issues early.',
  },
  {
    id: 'faq8',
    category: 'Treatments',
    question: 'Is teeth whitening available at your practice?',
    answer:
      'Yes — we offer professional in-office teeth whitening which delivers significantly brighter results compared to over-the-counter products. Our whitening treatments are safe, effective, and tailored to your individual needs. The procedure is performed privately and comfortably at our practice. Results vary by individual; please speak with one of our dentists to find out if whitening is suitable for you.',
  },
  {
    id: 'faq9',
    category: 'Treatments',
    question: 'Do you offer sedation dentistry?',
    answer:
      '[PLACEHOLDER — Please confirm with the practice and update this answer.] We understand that dental anxiety is real and very common. Please speak with our team about your concerns and we will do our best to make your experience as comfortable as possible. We offer various comfort measures to help nervous patients.',
  },
  {
    id: 'faq10',
    category: 'Treatments',
    question: 'How long does the dental implant process take?',
    answer:
      'The dental implant process typically takes 3 to 6 months from start to finish, depending on your individual circumstances. It involves: (1) Initial consultation and planning, (2) Implant placement surgery, (3) A healing/osseointegration period (typically 3–6 months), and (4) Placement of the final crown. Some patients may require additional procedures such as bone grafting which can extend the timeline. Dr. Petry will provide a personalised treatment plan at your consultation.',
  },
  {
    id: 'faq11',
    category: 'General',
    question: 'Where is TD Family Dentistry located?',
    answer:
      'We are located at 22167 Westheimer Pkwy Ste 110, Katy, TX 77450. Our practice is conveniently situated along Westheimer Parkway, easily accessible from Katy, Cinco Ranch, Sugar Land, Richmond, Fulshear, and surrounding communities. Free parking is available on-site. Use Google Maps for turn-by-turn directions.',
  },
  {
    id: 'faq12',
    category: 'Regulations',
    question: 'How is TD Family Dentistry regulated?',
    answer:
      'TD Family Dentistry, PLLC operates under the regulation of the Texas State Board of Dental Examiners (TSBDE). All dentists practising in our office hold valid Texas dental licences issued by the TSBDE. The practice adheres to all applicable federal and state laws including HIPAA patient privacy regulations and OSHA infection control standards. You can verify dental licences through the TSBDE website at tsbde.texas.gov.',
  },
]
