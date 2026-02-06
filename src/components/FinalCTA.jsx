import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function FinalCTA() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const btnRef = useRef(null)

  useEffect(() => {
    const btn = btnRef.current
    if (!btn) return

    const onMouseMove = (e) => {
      const rect = btn.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) * 0.3
      const y = (e.clientY - rect.top - rect.height / 2) * 0.3
      gsap.to(btn, { x, y, duration: 0.3, ease: 'power2.out' })
    }
    const onMouseLeave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' })

    btn.addEventListener('mousemove', onMouseMove)
    btn.addEventListener('mouseleave', onMouseLeave)
    return () => {
      btn.removeEventListener('mousemove', onMouseMove)
      btn.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  useEffect(() => {
    if (!sectionRef.current || !headingRef.current) return
    gsap.fromTo(headingRef.current, { y: 30, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
    })
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0F172A 0%, #1e293b 50%, #0F172A 100%)',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20 opacity-50 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 ref={headingRef} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Simplify retail. Scale faster. Sell smarter.
        </h2>
        <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
          Join thousands of businesses running on Rapid Retailer. Start your free trial today.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            ref={btnRef}
            href="#get-started"
            className="inline-block px-8 py-4 rounded-xl bg-primary text-white font-semibold shadow-glow hover:shadow-glow-lg transition-shadow"
          >
            Start Free Trial
          </a>
          <a
            href="#sales"
            className="inline-block px-8 py-4 rounded-xl border-2 border-white/60 text-white font-semibold hover:bg-white/10 hover:border-white transition-colors"
          >
            Talk to Sales
          </a>
        </div>
      </div>
    </section>
  )
}
