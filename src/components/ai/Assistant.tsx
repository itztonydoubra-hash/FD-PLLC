import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Bot } from 'lucide-react'
import { practice, faqs } from '../../data/practice'
import { services } from '../../data/services'

type Message = {
  id: number
  from: 'user' | 'bot'
  text: string
}

const quickChips = [
  'What are your hours?',
  'Where are you located?',
  'Do you take my insurance?',
  'Book an appointment',
  'Emergency dental care',
  'What services do you offer?',
]

function getResponse(input: string): string {
  const q = input.toLowerCase().trim()

  // Greetings
  if (/^(hi|hello|hey|good (morning|afternoon|evening)|howdy|hola)/.test(q)) {
    return `Hello! Welcome to ${practice.name}. I'm here to help with questions about our practice, services, hours, and more. How can I help you today?`
  }

  // Booking / appointment
  if (/book|appointment|schedule|reserve|slot/.test(q)) {
    return `To book an appointment at ${practice.name}, you can:\n\n📅 Use the online booking form at the top of this page\n📞 Call us at ${practice.contact.phone}\n✉️ Email us at ${practice.contact.email}\n\nWe're open Mon–Thu and Fri & Sat mornings. Same-day emergency slots are also available — just call us!`
  }

  // Hours
  if (/hours|open|close|schedule|when|time/.test(q)) {
    const hoursText = practice.hours
      .map((h) => `${h.day.substring(0, 3)}: ${h.closed ? 'Closed' : `${h.open} – ${h.close}`}`)
      .join('\n')
    return `Our office hours are:\n\n${hoursText}\n\nIf you have a dental emergency outside of hours, please call ${practice.contact.phone} for guidance.`
  }

  // Location / address
  if (/where|address|location|directions|map|find you|katy|westheimer/.test(q)) {
    return `We are located at:\n\n📍 ${practice.address.full}\n\nConveniently located on Westheimer Pkwy in Katy, TX — easily accessible from Cinco Ranch, Sugar Land, Richmond, and Fulshear. Free parking is available on-site.\n\nGoogle Maps: ${practice.address.mapsLink}`
  }

  // Services list
  if (/what services|list of services|all services|what do you (do|offer|provide|treat)/.test(q)) {
    const list = services.map((s) => `• ${s.name}`).join('\n')
    return `We offer a comprehensive range of dental services:\n\n${list}\n\nVisit our Services page for full details, or ask me about any specific treatment!`
  }

  // Implants
  if (/implant/.test(q)) {
    return `Dental implants are one of our most popular services! They are the gold standard for replacing missing teeth — permanent, natural-looking, and built to last a lifetime.\n\nThe process typically takes 3–6 months and involves:\n1. Consultation & 3D planning\n2. Implant placement surgery\n3. Healing period (osseointegration)\n4. Final crown placement\n\nCall ${practice.contact.phone} to schedule a consultation with Dr. Petry.`
  }

  // Whitening
  if (/whiten|whitening|bleach/.test(q)) {
    return `Yes, we offer professional in-office teeth whitening! 🦷✨\n\nOur treatment can achieve results 6–10 shades whiter in a single appointment — far beyond any over-the-counter product. It's safe, supervised, and customised to your needs.\n\nCall ${practice.contact.phone} to book your whitening appointment!`
  }

  // Cleaning
  if (/clean|cleaning|hygien|polish|scale/.test(q)) {
    return `Professional teeth cleanings are the foundation of great oral health! We recommend cleanings every 6 months for most patients.\n\nDuring your cleaning appointment:\n✓ Tartar & plaque removal\n✓ Full oral examination\n✓ Polishing\n✓ Personalised home care advice\n\nBook your cleaning: ${practice.contact.phone}`
  }

  // Sedation
  if (/sedation|anxious|nervous|afraid|scared|anxiety|fear/.test(q)) {
    return `Dental anxiety is completely normal and we understand! Our team is trained to work with nervous patients in a calm, compassionate way.\n\nIf you're worried about treatment, please let us know when you call — we'll make extra time to explain everything and ensure your comfort.\n\nCall us at ${practice.contact.phone} and we'll take great care of you.`
  }

  // Insurance
  if (/insurance|insur|cover|ppo|delta|cigna|aetna|bluecross|metlife|united/.test(q)) {
    return `We accept most PPO dental insurance plans, including:\n• Delta Dental\n• Cigna\n• Aetna\n• BlueCross BlueShield\n• MetLife\n• United Concordia\n• And many more!\n\nWe also offer CareCredit financing for patients without insurance or for treatments not covered by your plan.\n\nCall ${practice.contact.phone} and our team will verify your benefits before your appointment!`
  }

  // Emergency
  if (/emergency|urgent|broken tooth|knocked.?out|abscess|swelling|severe pain|toothache/.test(q)) {
    return `🚨 DENTAL EMERGENCY? Call us immediately at ${practice.contact.phone}\n\nWe reserve same-day slots for dental emergencies including:\n• Severe tooth pain\n• Knocked-out teeth\n• Broken teeth\n• Dental abscesses\n• Lost crowns or fillings\n\n⚠️ For life-threatening emergencies (severe swelling, difficulty breathing), call 911 immediately.`
  }

  // Children / kids
  if (/child|children|kid|baby|toddler|pediatric|infant/.test(q)) {
    return `Absolutely! We are a family dental practice and welcome patients of all ages, including young children. 👶🦷\n\nWe recommend bringing children in for their first visit around age 1 or when their first tooth appears. Early visits help build positive dental habits that last a lifetime!\n\nCall ${practice.contact.phone} to book an appointment for your little ones.`
  }

  // Regulations / TSBDE
  if (/regulat|license|tsbde|board|complian|safe/.test(q)) {
    return `${practice.name} operates under the regulation of the Texas State Board of Dental Examiners (TSBDE).\n\nAll dentists hold valid Texas dental licences. We comply fully with:\n• HIPAA patient privacy regulations\n• OSHA infection control standards\n• All applicable Texas dental practice laws\n\nYou can verify dental licences at tsbde.texas.gov.`
  }

  // FAQ lookup
  const matchedFAQ = faqs.find(
    (faq) =>
      faq.question.toLowerCase().includes(q) ||
      q.includes(faq.question.toLowerCase().split(' ').slice(0, 3).join(' '))
  )
  if (matchedFAQ) {
    return matchedFAQ.answer
  }

  // Doctors / team
  if (/doctor|dentist|dr\.?|staff|team|petry|raspberry|who/.test(q)) {
    return `Our dental team is led by:\n\n👩‍⚕️ Dr. Tracy Petry, DDS — Principal Dentist\nSpecialities: Family Dentistry, Cosmetic Dentistry, Implants\n\n👩‍⚕️ Dr. Dana Raspberry, DDS — Associate Dentist\nSpecialities: General Dentistry, Orthodontics, Preventive Care\n\nBoth doctors are committed to uncompromising excellence in dental care. Visit our Team page for full profiles.`
  }

  // Phone / contact
  if (/phone|call|contact|number|reach|get in touch/.test(q)) {
    return `You can reach ${practice.name} at:\n\n📞 Phone: ${practice.contact.phone}\n✉️ Email: ${practice.contact.email}\n📍 Address: ${practice.address.full}\n\nWe're happy to help with any questions!`
  }

  // Pricing / cost
  if (/price|cost|how much|fee|affordable|cheap|expensive|payment/.test(q)) {
    return `Dental treatment costs vary depending on the procedure. We offer:\n\n• Most PPO insurance plans accepted\n• CareCredit financing (0% interest options available)\n• Flexible payment arrangements\n\nFor specific pricing on a treatment, please call us at ${practice.contact.phone} and we'll provide a detailed estimate after reviewing your needs.`
  }

  // Default / fallback
  return `Thank you for your question! For the most accurate answer, please contact our team directly:\n\n📞 ${practice.contact.phone}\n✉️ ${practice.contact.email}\n\nOr visit our Contact page to send us a message. We typically respond within 1 business day.\n\n⚠️ HIPAA Reminder: Please do not share personal health or insurance information in this chat.`
}

export default function Assistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      from: 'bot',
      text: `Hi! I'm the TD Family Dentistry virtual assistant. I can help with questions about our services, hours, location, insurance, and more.\n\n⚠️ Please do not share personal health information in this chat. For medical advice, please speak directly with our dental team.`,
    },
  ])
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  const send = (text: string) => {
    if (!text.trim()) return
    const userMsg: Message = { id: Date.now(), from: 'user', text: text.trim() }
    const botMsg: Message = {
      id: Date.now() + 1,
      from: 'bot',
      text: getResponse(text.trim()),
    }
    setMessages((prev) => [...prev, userMsg, botMsg])
    setInput('')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    send(input)
  }

  return (
    <div id="assistant">
      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-20 right-5 z-[70] w-14 h-14 rounded-full shadow-warm-lg flex items-center justify-center transition-all duration-300 ${
          open ? 'bg-red-500' : 'bg-charcoal'
        }`}
        aria-label={open ? 'Close assistant' : 'Open dental assistant'}
      >
        {open ? <X size={22} className="text-white" /> : <MessageCircle size={22} className="text-white" />}
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-40 right-5 z-[70] w-80 sm:w-96 bg-white rounded-3xl shadow-card-lg border border-gray-mid flex flex-col overflow-hidden max-h-[500px]">
          {/* Header */}
          <div className="bg-charcoal px-5 py-4 flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Bot size={16} className="text-white" />
            </div>
            <div>
              <div className="font-display font-bold text-white text-sm">Ask Our Team</div>
              <div className="text-white/60 text-xs">TD Family Dentistry · Virtual Assistant</div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="ml-auto text-white/60 hover:text-white transition-colors"
              aria-label="Close chat"
            >
              <X size={16} />
            </button>
          </div>

          {/* HIPAA banner */}
          <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-2 text-xs text-yellow-800 flex items-start gap-1.5">
            <span className="mt-0.5">⚠️</span>
            <span>
              <strong>HIPAA Notice:</strong> Do not share personal health or insurance info in this
              chat. This is an informational assistant only.
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-line leading-relaxed ${
                    msg.from === 'user'
                      ? 'bg-charcoal text-white rounded-br-sm'
                      : 'bg-milk text-ink rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Quick chips */}
          {messages.length <= 2 && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {quickChips.map((chip) => (
                <button
                  key={chip}
                  onClick={() => send(chip)}
                  className="text-xs bg-milk text-charcoal font-semibold px-3 py-1.5 rounded-full hover:bg-charcoal hover:text-white transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-gray-mid px-3 py-3 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 px-3 py-2 rounded-lg bg-gray-light text-sm text-ink placeholder:text-gray-dark focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="w-9 h-9 bg-charcoal rounded-lg flex items-center justify-center text-white hover:bg-gold transition-colors disabled:opacity-40"
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
