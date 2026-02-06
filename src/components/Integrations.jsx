import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ITEMS = [
  { name: 'Payment Gateways', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
  { name: 'Printers', icon: 'M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5M9 21V3m0 18h6V3m0 18v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4' },
  { name: 'Barcode Scanners', icon: 'M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z' },
  { name: 'Accounting', icon: 'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z' },
  { name: 'E-commerce', icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9' },
]

export default function Integrations() {
  const sectionRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(gridRef.current?.children || [], { scale: 0.9, opacity: 0 }, {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: 'back.out(1.2)',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      })

      gridRef.current?.childNodes.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          gsap.to(el, { scale: 1.05, rotation: 2, duration: 0.25, ease: 'power2.out' })
        })
        el.addEventListener('mouseleave', () => {
          gsap.to(el, { scale: 1, rotation: 0, duration: 0.25 })
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="integrations" className="py-24 bg-dark text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-slate-900 to-dark pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <p className="text-primary font-semibold text-sm uppercase tracking-widest text-center mb-3">Integration</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Sell everywhere, anywhere</h2>
        <p className="text-slate-400 text-center max-w-2xl mx-auto mb-10">
          Connect your POS to payments, hardware, and your existing stack. One dashboard for all your locations and channels.
        </p>
        <div className="flex justify-center mb-14">
          <a
            href="#integrations"
            className="px-6 py-3 rounded-xl border-2 border-primary text-primary font-semibold hover:bg-primary/10 transition-colors"
          >
            Explore more
          </a>
        </div>
        <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {ITEMS.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 border border-white/10 text-white hover:border-primary/40 hover:bg-white/10 transition-colors cursor-default"
            >
              <span className="text-primary mb-3">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
              </span>
              <span className="text-sm font-medium text-center text-slate-300">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
