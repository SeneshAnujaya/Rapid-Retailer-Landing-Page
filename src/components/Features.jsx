import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FEATURES = [
  { title: 'Smart Billing & Invoices', desc: 'Create professional invoices, apply taxes and discounts, and accept multiple payment methods.' },
  { title: 'Barcode & Serial Number Tracking', desc: 'Scan barcodes and track items by serial number for warranty and returns.' },
  { title: 'Stock Alerts & Reports', desc: 'Get low-stock alerts and rich reports for sales, profit, and inventory.' },
  { title: 'Customer Management', desc: 'Store customer details, purchase history, and loyalty for better service.' },
  { title: 'Supplier & Purchase Tracking', desc: 'Manage suppliers, purchase orders, and cost of goods.' },
  { title: 'Tax & Discount Engine', desc: 'Flexible tax rules and discount types (%, fixed, BOGO) for any region.' },
]

export default function Features() {
  const sectionRef = useRef(null)
  const stickyRef = useRef(null)
  const panelsRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const sticky = stickyRef.current
    const panelsEl = panelsRef.current
    if (!section || !sticky || !panelsEl) return

    const panels = Array.from(panelsEl.children)
    if (panels.length === 0) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        pin: sticky,
      })

      panels.forEach((panel, i) => {
        gsap.fromTo(panel, { x: i % 2 === 0 ? -40 : 40, opacity: 0 }, {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: panel, start: 'top 80%', end: 'top 30%', scrub: 0.5 },
        })
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="features" className="py-24 bg-bg-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-primary font-semibold text-sm uppercase tracking-widest text-center mb-3">Features</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-dark text-center mb-4">The POS you need, at your fingertips</h2>
        <p className="text-slate-600 text-center max-w-2xl mx-auto mb-20">Whether you’re a single shop or a growing chain, we have the tools that fit.</p>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div ref={panelsRef} className="space-y-16">
            {FEATURES.map((f, i) => (
              <div key={i} className={i % 2 === 0 ? '' : 'lg:text-right'}>
                <h3 className="text-xl font-bold text-dark mb-2">{f.title}</h3>
                <p className="text-slate-600 max-w-lg">{f.desc}</p>
              </div>
            ))}
          </div>

          <div ref={stickyRef} className="relative lg:sticky lg:top-32">
            <div className="rounded-2xl bg-white border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex gap-2">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-sm">Product</span>
                  <span className="font-semibold text-dark">Smart Billing</span>
                </div>
                <div className="h-10 bg-slate-100 rounded-lg" />
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-20 bg-primary/10 rounded-lg" />
                  <div className="h-20 bg-accent/10 rounded-lg" />
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 h-12 rounded-lg bg-primary text-white flex items-center justify-center text-sm font-medium">Complete Sale</div>
                  <div className="flex-1 h-12 rounded-lg border border-slate-200 flex items-center justify-center text-sm">Hold</div>
                </div>
              </div>
            </div>
            <div className="absolute -z-10 inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl blur-2xl opacity-60" />
          </div>
        </div>
      </div>
    </section>
  )
}
