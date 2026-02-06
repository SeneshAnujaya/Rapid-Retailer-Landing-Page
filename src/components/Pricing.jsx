import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PLANS = [
  { name: 'Starter', tagline: 'Small shops', price: 29, period: 'month', features: ['1 register', 'Basic billing', 'Email support'] },
  { name: 'Business', tagline: 'Most popular', price: 79, period: 'month', featured: true, features: ['Multi-user', 'Inventory + reports', 'Priority support', 'API access'] },
  { name: 'Enterprise', tagline: 'Custom', price: null, period: null, features: ['Multi-branch', 'Dedicated support', 'SLA', 'Custom integrations'] },
]

export default function Pricing() {
  const [yearly, setYearly] = useState(false)
  const cardsRef = useRef(null)

  useEffect(() => {
    if (!cardsRef.current?.children?.length) return
    gsap.fromTo(cardsRef.current.children, { y: 50, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: { trigger: cardsRef.current, start: 'top 80%' },
    })
  }, [])

  return (
    <section id="pricing" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-primary font-semibold text-sm uppercase tracking-widest text-center mb-3">Pricing</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-dark text-center mb-4">Plans for every budget</h2>
        <p className="text-slate-600 text-center max-w-2xl mx-auto mb-10">Whether you’re a small shop or a large chain, we have a plan that’s right for you.</p>

        <div className="flex justify-center mb-14">
          <button
            type="button"
            onClick={() => setYearly(!yearly)}
            className="flex items-center gap-3 px-4 py-2 rounded-full bg-slate-100 text-slate-600 font-medium hover:bg-slate-200/80 transition-colors"
          >
            <span className={!yearly ? 'text-primary font-semibold' : ''}>Monthly</span>
            <span
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${yearly ? 'bg-primary' : 'bg-slate-300'}`}
            >
              <span
                className="absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ease-out"
                style={{
                  left: yearly ? '26px' : '4px',
                  background: 'white',
                }}
              />
            </span>
            <span className={yearly ? 'text-primary font-semibold' : ''}>Yearly</span>
            <span className="text-xs text-slate-500 hidden sm:inline">Save 20%</span>
          </button>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {PLANS.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-2xl border-2 p-6 sm:p-8 transition-all duration-300 ${
                plan.featured
                  ? 'border-primary bg-primary/5 shadow-glow scale-105 z-10'
                  : 'border-slate-200 bg-white hover:border-primary/40 hover:shadow-lg'
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-primary text-white text-xs font-semibold">
                  Most popular
                </span>
              )}
              <h3 className="text-xl font-bold text-dark">{plan.name}</h3>
              <p className="text-slate-500 text-sm mt-1">{plan.tagline}</p>
              <div className="mt-6 mb-6">
                {plan.price != null ? (
                  <>
                    <span className="text-4xl font-extrabold text-dark">${yearly ? Math.round(plan.price * 0.8) : plan.price}</span>
                    <span className="text-slate-500">/{plan.period}</span>
                  </>
                ) : (
                  <span className="text-2xl font-bold text-dark">Custom</span>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-slate-600 text-sm">
                    <span className="text-primary">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#get-started"
                className={`block w-full py-3 rounded-xl text-center font-semibold transition-all ${
                  plan.featured
                    ? 'bg-primary text-white shadow-lg shadow-primary/25 hover:shadow-glow'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
