import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TitleChip from './TitleChip'
import { BoxIcon, GemIcon, QrCode, ShieldCheckIcon,  StoreIcon, UsersIcon, Zap } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const CARDS = [
  { title: 'Lightning Fast Billing', desc: 'Check out in seconds with barcode scan, quick keys, and smart suggestions.', icon: <Zap className='text-[#b8ddff]'/> },
  { title: 'Real-time Inventory', desc: 'Stock levels update instantly across all devices and locations.', icon: <BoxIcon className='text-[#b8ddff]'/> },
  { title: 'Secure Cloud Sync', desc: 'Your data is encrypted and synced safely to the cloud.', icon: <ShieldCheckIcon className='text-[#b8ddff]'/> },
  { title: 'Multi-Branch Support', desc: 'Manage multiple stores from one dashboard with consolidated reporting.', icon: <StoreIcon className='text-[#b8ddff]'/> },
  { title: 'Role-Based Access', desc: 'Control who sees what with granular permissions for staff.', icon: <UsersIcon className='text-[#b8ddff]'/> },
  { title: 'QR Ordering', desc: 'Customers can scan a QR code to place orders directly from their table or device.', icon: <QrCode className='text-[#b8ddff]'/> },
]

export default function CoreValue() {
  const sectionRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardsRef.current?.children || [], { y: 60, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      })

      cardsRef.current?.childNodes.forEach((card) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, { y: -6, boxShadow: '0 20px 40px -15px rgba(59, 130, 246, 0.45)', duration: 0.35, ease: 'power2.out' })
          gsap.to(card.querySelector('.card-icon'), { scale: 1.1, rotation: 5, duration: 0.3 })
        })
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { y: 0, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', duration: 0.35, ease: 'power2.out' })
          gsap.to(card.querySelector('.card-icon'), { scale: 1, rotation: 0, duration: 0.3 })
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="solutions" className="py-24 bg-gradient-to-b from-dark/95 via-dark/80 to-dark/95 text-white relative overflow-hidden">
       {/* <div className="absolute inset-0 bg-gradient-to-b from-[#c8deff] via-slate-200 to-[#bcd7ff] pointer-events-none" /> */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-[#3ba0ff52] to-dark pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* <p className="text-primary font-semibold text-sm uppercase tracking-widest text-center mb-3">Our values</p> */}
        <TitleChip title="Our values" icon={<GemIcon className="w-5 h-5 text-[#8bc7ff]" />}/>
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">The strategic choice for modern retail</h2>
        <p className="text-slate-200 text-center max-w-2xl mx-auto mb-16 font-light text-[0.9rem]">We’re on a mission to bring clarity to retail operations and put you in control of every sale, every store.</p>
        <div ref={cardsRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CARDS.map((card, i) => (
            <div
              key={i}
              className="card rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-6 hover:border-primary/30 transition-colors cursor-default"
              style={{ boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}
            >
              <div className="card-icon w-12 h-12 rounded-xl bg-[#59aefd8a] flex items-center justify-center text-2xl mb-4">
                {card.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{card.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
