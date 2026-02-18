import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TitleChip from './TitleChip';
import { BadgeDollarSign, DollarSign } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger)

const ESSENTIAL_FEATURES = [
  "Sales Management (Cash, Card, Bank Transfer & Credit)",
  "Inventory Management with Serial Tracking",
  "Customer & Supplier Management",
  "Purchase & Supplier Return Management",
  "Sales Returns & Bill Hold Option",
  "Expense Management",
  "Cash In / Out & Payment Tracking",
  "30+ Business Reports (Sales, Inventory, Accounting & More)"
];

const BUSINESS_FEATURES = [
  "Everything in Essential",
  "Full Accounting Module (Ledger, Trial Balance, Balance Sheet)",
  "Wholesale & Delivery Order Management",
  "Customer Quotations & Performa Invoices",
  "Sales Rep Management (Auto Commission Calculation)",
  "Multiple Inventory Locations & Transfers",
  "VAT Management & Accounts Payable/Receivable",
  "Mobile Billing App Option"
];

const PREMIUM_FEATURES = [
  "Everything in Business",
  "Multi-Branch Management (Centralized System)",
  "Customer Loyalty Point System",
  "Payroll Management (Salary, Attendance, Advances)",
  "Recurring Transactions",
  "Fixed Asset Management",
  "Multi-Branch Accounting & Consolidated Reports",
  "Advanced Reporting (Sales Rep, Payroll & Branch Reports)"
];

const PLANS = [
  { name: 'Essential', tagline: 'Perfect for small businesses', price: '4,000', annualPrice: '36,000', setupFee:'10,000', period: 'month', features: [...ESSENTIAL_FEATURES] },
  { name: 'Business', tagline: 'Perfect for growing businesses', price: '6,000', annualPrice: '54,000', setupFee:'15,000', period: 'month', featured: true, features: [...BUSINESS_FEATURES] },
  { name: 'Premium', tagline: 'Best for multi-branch businesses', price: '10,000', annualPrice: '90,000', setupFee:'15,000', period: 'month', features: [...PREMIUM_FEATURES] },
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
        {/* <p className="text-primary font-semibold text-sm uppercase tracking-widest text-center mb-3">Pricing</p> */}
         <TitleChip title="Pricing" icon={<BadgeDollarSign className="w-5 h-5" />} white={true}/>
        <h2 className="text-3xl sm:text-4xl font-bold text-dark text-center mb-2">Plans for every budget</h2>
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
            <span className="text-xs text-slate-500 hidden sm:inline">Save 25%</span>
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
                    <span className="text-4xl font-extrabold text-slate-800 mr-1">{yearly ? plan.annualPrice : plan.price}</span><span className='text-slate-400 font-normal text-normal'>/ LKR</span>
                    <p className="text-slate-500 text-[0.85rem] mt-1">One-Time Setup Fee <span className='text-primary font-semibold'>{plan.setupFee}LKR</span></p>
                  </>
                ) : (
                  <span className="text-2xl font-bold text-dark">Custom</span>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-slate-600 text-[0.85rem]">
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
