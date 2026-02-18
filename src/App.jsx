import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustStats from './components/TrustStats'
import CoreValue from './components/CoreValue'
import Features from './components/Features'
import AdvancedModules from './components/AdvancedModules'
import Integrations from './components/Integrations'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import BrandSlider from './components/BrandSlider'
import BrandSection from './components/BrandSection'

export default function App() {
  return (
    <>
      {/* <a
        href="#main"
        className="sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg focus:w-auto focus:h-auto focus:m-0 focus:overflow-visible focus:[clip:auto]"
      >
        Skip to main content
      </a> */}
      <Navbar />
      <main id="main">
        <Hero />
        {/* <TrustStats /> */}
        <BrandSection/>
        {/* <BrandSlider /> */}
        <CoreValue />
        <Features />
        <AdvancedModules />
        <Integrations />
        <Pricing />
         <FinalCTA />
        <FAQ />
       
        <Footer />
      </main>
    </>
  )
}
