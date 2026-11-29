import { Phone, AlertTriangle } from 'lucide-react'
import { practice } from '../../data/practice'

export default function EmergencyStrip() {
  return (
    <div className="bg-blue text-white py-2.5">
      <div className="wrap flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-sm">
        <div className="flex items-center gap-2 font-semibold">
          <AlertTriangle size={15} className="text-yellow-300 flex-shrink-0" />
          <span>Dental Emergency? Same-day appointments available.</span>
        </div>
        <a
          href={`tel:${practice.contact.phoneRaw}`}
          className="flex items-center gap-1.5 font-bold text-yellow-300 hover:text-white transition-colors"
        >
          <Phone size={14} />
          Call Now: {practice.contact.phone}
        </a>
      </div>
    </div>
  )
}
