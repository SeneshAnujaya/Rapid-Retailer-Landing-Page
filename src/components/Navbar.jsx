import { useState } from 'react'
import { useScrollBackground } from '../hooks/useScrollBackground'
import gsap from 'gsap';
import Logo from '../assets/RapidLogo.png';
import Button from './Button';
import { CalendarArrowUp, PhoneCallIcon } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Integrations', href: '#integrations' },
  { label: 'Developers', href: '#developers' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useScrollBackground()

  const handleLinkHover = (e, isHover) => {
    const el = e.currentTarget
    gsap.to(el.querySelector('.nav-underline'), {
      scaleX: isHover ? 1 : 0,
      transformOrigin: 'left',
      duration: 0.3,
      ease: 'power2.out',
    })
  }

  const handleCtaHover = (e, isHover) => {
    gsap.to(e.currentTarget, {
      boxShadow: isHover ? '0 0 30px -5px rgba(59, 130, 246, 0.6)' : '0 4px 14px 0 rgba(59, 130, 246, 0.25)',
      scale: isHover ? 1.02 : 1,
      duration: 0.3,
      ease: 'power2.out',
    })
  }

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{ backgroundColor: 'rgba(248, 250, 252, 0)' }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          <a href="#" className="flex items-center gap-2 text-dark font-bold text-xl tracking-tight shrink-0">
            {/* <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm">RR</span> */}
            {/* Rapid Retailer */}
            <div>  <img src={Logo} alt="Rapid Retailer Logo" className="w-48" /></div>

          </a>

          {/* Desktop menu — centered */}
          <div className="hidden lg:flex flex-1 justify-center">
            <div className="flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative text-slate-600 hover:text-primary font-medium text-sm py-2"
                  onMouseEnter={(e) => handleLinkHover(e, true)}
                  onMouseLeave={(e) => handleLinkHover(e, false)}
                >
                  {link.label}
                  <span className="nav-underline absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 origin-left rounded" />
                </a>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {/* <a
              href="#login"
              className="px-4 py-2.5 rounded-lg border-2 border-primary text-primary font-semibold text-sm hover:bg-primary/5 transition-colors"
            >
              Contact Us
            </a> */}
            <Button as="a" href="#login" icon={PhoneCallIcon}>
              Contact Us
            </Button>

            <Button as="a" href="#login" icon={CalendarArrowUp} variant='primary'>
              Book a Demo
            </Button>
            {/* <a
              href="#get-started"
              className="px-5 py-2.5 rounded-lg bg-primary text-white font-semibold text-sm shadow-lg shadow-primary/25 hover:shadow-glow transition-shadow"
              onMouseEnter={(e) => handleCtaHover(e, true)}
              onMouseLeave={(e) => handleCtaHover(e, false)}
            >
              Book a Demo
            </a> */}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200/80 bg-bg-light/95 backdrop-blur-lg px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block py-2 text-slate-600 font-medium"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-200 flex flex-col gap-2">
            <a href="#login" className="py-2 text-slate-600 font-medium">Login</a>
            <a href="#get-started" className="py-3 rounded-lg bg-primary text-white font-semibold text-center">
              Sign Up
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
