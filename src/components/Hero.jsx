import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ArrowUpRightFromCircle, CalendarArrowUp } from 'lucide-react'
import Button from './Button';
import Dashboard from '../assets/rapiddashboard.png';
import Billing from '../assets/rapidBilling.png';
import RestaurantBilling from '../assets/restaurantBilling.png';
import MouseBlob from './MouseBlob';
import { Typewriter } from 'react-simple-typewriter'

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



  const headlineStart = ' Faster Retail with'
  const brandName = 'Rapid Retailer'
  const headlineEnd = ' POS'
  const charsStart = headlineStart.split('')
  const charsBrand = brandName.split('')
  const charsEnd = headlineEnd.split('')

  const dashboards = [Dashboard, Billing, RestaurantBilling];
  const [activeIndex, setActiveIndex] = useState(0);
  const imageRef = useRef(null)
  const floatRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % dashboards.length)
    }, 3500)

    return () => clearInterval(interval)
  }, [])


  useEffect(() => {
    if (!imageRef.current) return

    gsap.fromTo(
      imageRef.current,
      {
        opacity: 0,
        x: 80,
        filter: "blur(6px)",
        scale: 1.02
      },
      {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        scale: 1,
        duration: 0.5,
        ease: "expo.out"
      }
    )

  }, [activeIndex])

  useEffect(() => {
    if (!floatRef.current) return

    // const floatAnim = gsap.to(floatRef.current, {
    //   y: -12,            // how much it floats up
    //   duration: 3,
    //   ease: "sine.inOut",
    //   yoyo: true,
    //   repeat: -1
    // })

    const floatAnim = gsap.to(floatRef.current, {
      y: -14,
      rotation: 0.1,
      duration: 3,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    })


    return () => floatAnim.kill()
  }, [])


  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setActiveIndex((prev) => (prev + 1) % dashboards.length)
  //   }, 3500) // change every 3.5s

  //   return () => clearInterval(interval)
  // }, [])



  return (
    <section id="get-started" ref={containerRef} className="relative min-h-screen flex flex-col justify-center pt-24 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-hero-glow  pointer-events-none -z-10" />

      <MouseBlob />
      {/* <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] 
                  bg-primary/30 rounded-full 
                  blur-[120px] 
                  animate-blob-slow will-change-transform" />

    
      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] 
                  bg-secondary/30 rounded-full 
                  blur-[120px] 
                  animate-blob-slower" />

   
      <div className="absolute top-[40%] left-[60%] w-[400px] h-[400px] 
                  bg-accent/25 rounded-full 
                  blur-[100px] 
                  animate-blob-reverse" /> */}
      {/* Blob 1 */}

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>

            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1 text-[0.83rem] font-medium text-primary ring-1 ring-primary-400/20 mb-3">
              Smart Retail Platform
            </span>
            {/* <h1 ref={headlineRef} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark leading-[1.1] tracking-normal mb-6">
              Faster Retail with <span className="text-primary">Rapid Retailer</span> POS
            </h1> */}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-80 leading-[1.1] tracking-normal mb-6">
              <Typewriter
                words={[
                  'Faster Retail with Rapid Retailer POS',
                  'Smart Inventory. Instant Billing.',
                  'Multi-store Sync. Super Fast.',
                ]}
                loop={0}            // 0 = infinite
                cursor
                cursorStyle="|"
                cursorColor="#3B82F6"
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={2000}   // wait before deleting
              />
            </h1>
            {/* <HeroTitle/> */}
            <p ref={subRef} className="text-sm sm:text-base text-slate-600 max-w-xl mb-8 leading-relaxed">
              Moving sales and inventory should never take more than a few taps. Billing, reports, and multi-store sync — built for speed and scale.
            </p>
            <div ref={ctaRef} className="flex flex-wrap gap-4 mb-12">

              <Button as="a" href="#login" icon={ArrowUpRightFromCircle} variant='primary'>
                Get Started
              </Button>
              <Button as="a" href="#login" icon={CalendarArrowUp} variant='outline'>
                Book a Demo
              </Button>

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
                    <span key={name} className="text-sm font-semibold text-slate-700">{name}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div ref={floatRef} className="relative w-full">
            <div className="relative rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200/80 shadow-2xl shadow-primary/10 p-0 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              {/* <div className="bg-slate-50 rounded-xl p-0 border border-slate-100">
                <img src={Dashboard} alt="POS Dashboard" className="rounded-lg border" />
              </div> */}
              <div className="bg-slate-50 rounded-xl border border-slate-100 overflow-hidden"  >
                <img
                  ref={imageRef}
                  key={activeIndex}
                  src={dashboards[activeIndex]}
                  alt="POS Dashboard"
                  className="w-full h-auto object-contain will-change-transform"
                />
              </div>


            </div>
            <div className="absolute -z-10 -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl opacity-60" />
          </div>
        </div>
      </div>
    </section>
  )
}
