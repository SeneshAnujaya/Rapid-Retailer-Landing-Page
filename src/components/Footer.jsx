import { useRef, useEffect } from 'react'
import gsap from 'gsap'

const FOOTER_LINKS = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Integrations', href: '#integrations' },
    { label: 'Changelog', href: '#' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Contact', href: '#' },
  ],
  Resources: [
    { label: 'Help Center', href: '#' },
    { label: 'Documentation', href: '#' },
    { label: 'API Status', href: '#' },
    { label: 'Community', href: '#' },
  ],
  Developers: [
    { label: 'API Docs', href: '#developers' },
    { label: 'SDKs', href: '#developers' },
    { label: 'Webhooks', href: '#developers' },
    { label: 'Sandbox', href: '#' },
  ],
  Legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Security', href: '#' },
  ],
}

const SOCIAL = [
  { name: 'Twitter', href: '#', icon: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z' },
  { name: 'LinkedIn', href: '#', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 110 4 2 2 0 010-4z' },
  { name: 'GitHub', href: '#', icon: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22' },
]

export default function Footer() {
  const iconsRef = useRef([])

  useEffect(() => {
    iconsRef.current.forEach((el) => {
      if (!el) return
      el.addEventListener('mouseenter', () => gsap.to(el, { scale: 1.15, rotation: 5, duration: 0.2 }))
      el.addEventListener('mouseleave', () => gsap.to(el, { scale: 1, rotation: 0, duration: 0.2 }))
    })
  }, [])

  return (
    <footer className="bg-dark text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12 mb-12">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <a href="#get-started" className="flex items-center gap-2 text-white font-bold text-lg mb-4">
              <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm">RR</span>
              Rapid Retailer
            </a>
            <p className="text-sm max-w-xs">The modern POS for retail, restaurants, and multi-location businesses.</p>
            <p className="text-white font-semibold text-sm mb-2">Follow us</p>
            <div className="flex gap-4">
              {SOCIAL.map((s, i) => (
                <a
                  key={i}
                  ref={(el) => (iconsRef.current[i] = el)}
                  href={s.href}
                  className="p-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                  aria-label={s.name}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={s.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm hover:text-white transition-colors">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-slate-700/50 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <span>© {new Date().getFullYear()} Rapid Retailer. All rights reserved.</span>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <a href="#get-started" className="hover:text-white transition-colors">Back to top</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of use</a>
            <a href="#" className="hover:text-white transition-colors">Disclosure</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
