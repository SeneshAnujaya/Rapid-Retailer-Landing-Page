import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: 50000, suffix: '+', label: 'Active Businesses' },
  { value: 99.9, suffix: '%', label: 'Uptime', decimal: true },
  { value: null, label: 'Fast Checkout Performance' },
  { value: null, label: 'Trusted Across Multiple Industries' },
]

const LOGOS = ['Retail', 'Electronics', 'Supermarkets', 'Restaurants']

function CountUp({ value, suffix = '', decimal = false }) {
  const elRef = useRef(null)

  useEffect(() => {
    if (value == null || !elRef.current) return
    const obj = { v: 0 }
    gsap.to(obj, {
      v: value,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: { trigger: elRef.current, start: 'top 85%', toggleActions: 'play none none none' },
      onUpdate: () => {
        if (!elRef.current) return
        const n = decimal ? obj.v.toFixed(1) : Math.round(obj.v)
        elRef.current.textContent = `${n}${suffix}`
      },
    })
  }, [value, suffix, decimal])

  if (value == null) return null
  return <span ref={elRef}>0{suffix}</span>
}

export default function TrustStats() {
  const sectionRef = useRef(null)
  const statsRef = useRef(null)
  const logosRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(statsRef.current?.children || [], { y: 40, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      })
      gsap.fromTo(logosRef.current?.children || [], { x: -20, opacity: 0 }, {
        x: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: logosRef.current, start: 'top 90%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-bg-light to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-1">
                {stat.value != null ? (
                  <CountUp value={stat.value} suffix={stat.suffix} decimal={stat.decimal} />
                ) : (
                  <span className="text-accent">✓</span>
                )}
              </div>
              <p className="text-slate-600 font-medium text-sm sm:text-base">{stat.label}</p>
            </div>
          ))}
        </div> */}
        {/* <p className="text-center text-slate-500 text-sm font-medium mb-6">Trusted by leading brands across sectors</p> */}
        {/* <div ref={logosRef} className="flex flex-wrap justify-center gap-8 sm:gap-12 opacity-80">
          {LOGOS.map((name, i) => (
            <div key={i} className="px-6 py-3 rounded-xl border border-slate-200 bg-white/60 text-slate-600 font-semibold text-lg">
              {name}
            </div>
          ))}
        </div> */}
      </div>
    </section>
  )
}
