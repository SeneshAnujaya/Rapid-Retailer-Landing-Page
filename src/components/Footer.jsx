import { useRef, useEffect } from 'react'
import gsap from 'gsap';
import FooterLogo from '../assets/rapidLogoWhite.png';
import { Twitter, Linkedin, Github, Facebook } from "lucide-react";
import FB from '../assets/fb.png';
import Tiktok from '../assets/tiktok.png';
import Whatsapp from '../assets/whatsapp.png';
import LinkedIn from '../assets/linkedin.png';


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
  // Developers: [
  //   { label: 'API Docs', href: '#developers' },
  //   { label: 'SDKs', href: '#developers' },
  //   { label: 'Webhooks', href: '#developers' },
  //   { label: 'Sandbox', href: '#' },
  // ],
  Legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Security', href: '#' },
  ],
}

const SOCIAL = [
  { name: "Facebook", href: "https://www.facebook.com/rapidretailer.net", icon: FB },
  { name: "TikTok", href: "https://www.tiktok.com/@voxxsys.international", icon: Tiktok },
   { name: "WhatsApp", href: "https://wa.me/94777170107", icon: Whatsapp },
   {name: "LinkedIn", href: "https://www.linkedin.com/company/voxxsysinternational/", icon: LinkedIn },
  // { name: "Twitter", href: "#", icon: Twitter },
  // { name: "LinkedIn", href: "#", icon: Linkedin },
  // { name: "GitHub", href: "#", icon: Github },
];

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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <a href="#get-started" className="flex items-center gap-2 text-white font-bold text-lg mb-4">
              {/* <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm">RR</span> */}
              {/* Rapid Retailer */}

              <img src={FooterLogo} alt="Rapid Retailer Logo" className="w-48 mb-4" />
            </a>


            <p className="text-sm max-w-xs mb-4">The modern POS for retail, restaurants, and multi-location businesses.</p>
            <p className="text-white font-semibold text-sm mb-2">Follow us</p>
            <div className="flex gap-4">
              {/* {SOCIAL.map((s, i) => (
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
              ))} */}

              {SOCIAL.map((item, i) => {
                const Icon = item.icon;
                return (
                  <a key={i} href={item.href} target='_blank' className="p-2 rounded-lg hover:bg-white/10 hover:text-[#8ec5ff] transition-colors">
                    {/* <Icon size={20} className=''/> */}
                    <img src={Icon} alt={`${item.name} icon`} className="h-5 opacity-80" />
                  </a>
                );
              })}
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
          <span>© {new Date().getFullYear()} <span className='text-[#8ec5ff]'>Rapid Retailer</span>. All rights reserved.</span>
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
