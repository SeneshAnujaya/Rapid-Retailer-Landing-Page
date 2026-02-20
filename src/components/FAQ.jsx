import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { BadgeQuestionMarkIcon } from 'lucide-react'
import TitleChip from './TitleChip'

const ITEMS = [
  { q: 'Is Rapid Retailer cloud-based?', a: 'Yes. Rapid Retailer runs in the cloud so you can access your data from any device. We also support offline mode so you can keep selling when the internet is down.' },
  { q: 'Can I use it offline?', a: 'Yes. Offline mode lets you process sales and update inventory when disconnected. All data syncs automatically when you’re back online.' },
  { q: 'Is it secure?', a: 'We use bank-level encryption, secure backups, and comply with industry standards so your business and customer data stay protected.' },
  { q: 'Can I migrate existing data?', a: 'Yes. We offer migration tools and support to bring in your products, customers, and history from other POS or spreadsheet systems.' },
  { q: 'Does it support multiple stores?', a: 'Yes. Business and Enterprise plans include multi-store management with one dashboard and consolidated reporting.' },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const contentRefs = useRef([])

  useEffect(() => {
    contentRefs.current.forEach((el, i) => {
      if (!el) return
      const isOpen = openIndex === i
      gsap.to(el, { height: isOpen ? 'auto' : 0, duration: 0.4, ease: 'power2.inOut', overflow: 'hidden' })
    })
  }, [openIndex])

  return (
    <section className="py-24 ">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* <p className="text-primary font-semibold text-sm uppercase tracking-widest text-center mb-3">FAQ</p> */}
        <TitleChip title="FAQ" icon={<BadgeQuestionMarkIcon className="w-5 h-5" />} white={true}/>
        <h2 className="text-3xl sm:text-4xl font-bold text-dark text-center mb-4">Frequently asked questions</h2>
        <p className="text-slate-600 text-center mb-12">Quick answers to common questions.</p>
        <div className="space-y-2">
          {ITEMS.map((item, i) => (
            <div
              key={i}
              className="rounded-xl bg-white border border-slate-200 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left font-semibold text-dark hover:bg-slate-50 transition-colors"
              >
                {item.q}
                <span
                  className={`text-primary transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              <div
                ref={(el) => (contentRefs.current[i] = el)}
                style={{ height: 0 }}
                className="px-5 pb-5"
              >
                <p className="text-slate-600 text-sm leading-relaxed pt-0">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
