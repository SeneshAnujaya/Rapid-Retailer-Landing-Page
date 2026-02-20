import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MODULES = [
  { title: 'Multi-Store Management', desc: 'One dashboard for all locations, with consolidated and per-store views.' },
  { title: 'Employee Roles', desc: 'Admin, Manager, Cashier — assign roles and permissions in seconds.' },
  { title: 'Sales Reports & Analytics', desc: 'Daily, weekly, monthly reports and trends to grow your business.' },
  { title: 'Cloud Backup', desc: 'Automatic backups so you never lose a sale or inventory data.' },
  { title: 'API & Integrations', desc: 'Connect to accounting, e-commerce, and custom apps via REST API.' },
  { title: 'Accounting Sync', desc: 'Export to QuickBooks, Xero, and other leading accounting tools.' },
]

export default function AdvancedModules() {
  const sectionRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardsRef.current?.children || [], { y: 80, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="developers" className="py-24  relative overflow-hidden bg-white/30">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-dark text-center mb-4">Built for scale</h2>
        <p className="text-slate-600 text-center max-w-2xl mx-auto mb-16">Advanced modules for growing and enterprise teams.</p>
        <div ref={cardsRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((m, i) => (
            <div
              key={i}
              className="rounded-2xl bg-bg-light border border-slate-200/80 p-6 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <h3 className="text-lg font-bold text-dark mb-2">{m.title}</h3>
              <p className="text-slate-600 text-sm">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
