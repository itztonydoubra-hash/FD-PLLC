import { useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import { faqs } from '../data/practice'

const categories = ['All', 'New Patients', 'Appointments', 'Insurance & Payment', 'Emergencies', 'Treatments', 'General', 'Regulations']

export default function FAQsPage() {
  const [openIdx, setOpenIdx] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = faqs.filter((faq) => {
    const matchesSearch =
      search === '' ||
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-gradient-to-br from-charcoal to-charcoal-dark text-white py-20 md:py-28">
        <div className="wrap text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/10 text-gold mb-5">
            FAQ
          </span>
          <h1 className="display-lg text-white mb-5">Frequently Asked Questions</h1>
          <p className="text-white/70 text-base max-w-xl mx-auto mb-8">
            Find quick answers to common questions about our practice, services, insurance, and more.
          </p>

          {/* Search */}
          <div className="max-w-lg mx-auto relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search FAQs..."
              className="w-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder:text-white/40 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Category tabs */}
      <div className="bg-white border-b border-gray-mid sticky top-16 z-30">
        <div className="wrap py-4 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-charcoal text-white shadow-warm'
                    : 'bg-gray-light text-gray-text hover:bg-milk hover:text-charcoal'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ accordion */}
      <section className="section bg-gray-light">
        <div className="wrap max-w-4xl">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-text">
              <Search size={40} className="mx-auto mb-4 opacity-30" />
              <p className="font-semibold text-charcoal mb-2">No results found</p>
              <p className="text-sm">Try a different search term or category.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((faq) => (
                <div key={faq.id} className="bg-white rounded-xl shadow-card overflow-hidden">
                  <button
                    className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 hover:bg-milk transition-colors"
                    onClick={() => setOpenIdx(openIdx === faq.id ? null : faq.id)}
                    aria-expanded={openIdx === faq.id}
                  >
                    <div className="flex-1">
                      <span className="text-xs font-bold tracking-widest uppercase text-gold-dark mr-2">
                        {faq.category}
                      </span>
                      <span className="font-semibold text-charcoal text-sm block mt-1">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      size={16}
                      className={`flex-shrink-0 text-gold-dark transition-transform duration-300 mt-1 ${
                        openIdx === faq.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openIdx === faq.id ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <div className="px-6 pb-5 text-sm text-gray-text leading-relaxed border-t border-gray-mid pt-4">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10 text-center bg-milk rounded-2xl p-8">
            <h3 className="font-display font-bold text-charcoal text-lg mb-2">Still have a question?</h3>
            <p className="text-gray-text text-sm mb-5">
              Can't find what you're looking for? Our friendly team is happy to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:+12818297887" className="btn-dark">Call Us: (281) 829-7887</a>
              <a href="mailto:info@tdfamilydentistry.com" className="btn-outline">Email Us</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
