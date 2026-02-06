import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ArrowUpRightFromCircle, CalendarArrowUp } from 'lucide-react'
import Button from './Button';
import Dashboard from '../assets/rapiddashboard.png';

export default function Hero() {
  const containerRef = useRef(null)
  const headlineRef = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)
  const mockupRef = useRef(null)
  const statsRowRef = useRef(null)
  const float1Ref = useRef(null)
  const float2Ref = useRef(null)
  const float3Ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.fromTo(headlineRef.current?.querySelectorAll('.char') || [], { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.03, ease: 'power4.out' })
        .fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.3')
        .fromTo(ctaRef.current?.children || [], { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.1 }, '-=0.2')
        .fromTo(statsRowRef.current, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.1')
        .fromTo(mockupRef.current, { scale: 0.92, opacity: 0, filter: 'blur(12px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 1, ease: 'power3.out' }, '-=1.2')
    }, containerRef)

    const floatTl = gsap.timeline({ repeat: -1, yoyo: true })
    floatTl.to(float1Ref.current, { y: -8, duration: 2.5, ease: 'sine.inOut' }, 0)
      .to(float2Ref.current, { y: -6, duration: 3, ease: 'sine.inOut' }, 0.3)
      .to(float3Ref.current, { y: -10, duration: 2.8, ease: 'sine.inOut' }, 0.6)

    return () => {
      ctx.revert()
      floatTl.kill()
    }
  }, [])

  // const headlineStart = 'Run your retail business faster with '
  // const brandName = 'Rapid Retailer'
  // const headlineEnd = ' POS'
  // const charsStart = headlineStart.split('')
  // const charsBrand = brandName.split('')
  // const charsEnd = headlineEnd.split('')

  const headlineStart = ' Faster Retail with'
  const brandName = 'Rapid Retailer'
  const headlineEnd = ' POS'
  const charsStart = headlineStart.split('')
  const charsBrand = brandName.split('')
  const charsEnd = headlineEnd.split('')



  return (
    <section id="get-started" ref={containerRef} className="relative min-h-screen flex flex-col justify-center pt-24 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            {/* <h1 ref={headlineRef} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark leading-[1.1] tracking-tight mb-6">
              {charsStart.map((char, i) => (
                <span key={`s-${i}`} className="char inline-block">{char === ' ' ? '\u00A0' : char}</span>
              ))}
              {charsBrand.map((c, i) => <span key={`b-${i}`} className="char text-primary inline-block">{c}</span>)}
              {charsEnd.map((char, i) => (
                <span key={`e-${i}`} className="char inline-block">{char === ' ' ? '\u00A0' : char}</span>
              ))}
            </h1> */}
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1 text-[0.83rem] font-medium text-primary ring-1 ring-primary-400/20 mb-3">
              Smart Retail Platform
            </span>
            <h1 ref={headlineRef} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark leading-[1.1] tracking-normal mb-6">
              Faster Retail with <span className="text-primary">Rapid Retailer</span> POS
            </h1>
            <p ref={subRef} className="text-sm sm:text-base text-slate-600 max-w-xl mb-8 leading-relaxed">
              Moving sales and inventory should never take more than a few taps. Billing, reports, and multi-store sync — built for speed and scale.
            </p>
            <div ref={ctaRef} className="flex flex-wrap gap-4 mb-12">
              {/* <a
                href="#get-started"
                className="group px-6 py-3.5 rounded-xl bg-primary text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-glow transition-all hover:scale-[1.02]"
              >
                Get Started Free
              </a> */}
              <Button as="a" href="#login" icon={ArrowUpRightFromCircle} variant='primary'>
                Get Started
              </Button>
              <Button as="a" href="#login" icon={CalendarArrowUp} variant='outline'>
                Book a Demo
              </Button>
              {/* <a
                href="#demo"
                className="px-6 py-3.5 rounded-xl border-2 border-slate-300 text-slate-700 font-semibold hover:border-primary hover:text-primary transition-colors"
              >
                Book a Demo
              </a> */}
            </div>
            {/* In-hero stats + partner logos like reference */}
            <div ref={statsRowRef} className="flex flex-wrap items-center gap-8 sm:gap-12 text-slate-600">
              <div>
                <span className="font-bold text-primary text-lg">200+</span>
                <span className="ml-1 text-sm">Active businesses</span>
              </div>
              <div>
                <span className="font-bold text-primary text-lg">24Hr</span>
                <span className="ml-1 text-sm">System Reliability</span>
              </div>
              <div className="w-full sm:w-auto border-t border-slate-200 pt-4 sm:pt-0 sm:border-t-0">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Trusted by brands across sectors</p>
                <div className="flex flex-wrap gap-4">
                  {['Retail', 'Electronics', 'Supermarkets', 'Restaurants'].map((name) => (
                    <span key={name} className="text-sm font-semibold text-slate-500">{name}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div ref={mockupRef} className="relative w-full">
            <div className="relative rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200/80 shadow-2xl shadow-primary/10 p-0 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
                {/* <span className="text-slate-400 text-sm ml-2 font-medium">POS Dashboard</span> */}
              </div>
              {/* <div className="grid grid-cols-3 gap-3 mb-4">
                {[['Sales', '$12,450', '↑ 12%'], ['Orders', '342', '↑ 8%'], ['Items', '1,240', '—']].map(([label, value, change], i) => (
                  <div key={i} ref={i === 0 ? float1Ref : i === 1 ? float2Ref : float3Ref} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <p className="text-xs text-slate-500 font-medium">{label}</p>
                    <p className="text-lg font-bold text-dark">{value}</p>
                    <p className="text-xs text-emerald-600">{change}</p>
                  </div>
                ))}
              </div> */}
              <div className="bg-slate-50 rounded-xl p-0 border border-slate-100">
                {/* <p className="text-xs text-slate-500 mb-2">Recent transaction</p>
                <div className="flex justify-between items-center">
                  <span className="font-medium">#INV-2847</span>
                  <span className="text-primary font-bold">$89.00</span>
                </div> */}
                <img src={Dashboard} alt="POS Dashboard" className="rounded-lg border" />
              </div>
            </div>
            <div className="absolute -z-10 -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl opacity-60" />
          </div>
        </div>
      </div>
    </section>
  )
}
