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
import BrandSection from './components/BrandSection';
import FluidCursor from './components/FluidCursor'
// import FluidCursor from "./components/FluidCursor";

// export default function App() {
//   return (
//     <>
   
//       <Navbar />
//          <FluidCursor />
//       <main id="main" className='relative z-10'>
       
//         <Hero />
//         {/* <TrustStats /> */}
//         <BrandSection/>
//         {/* <BrandSlider /> */}
//         <CoreValue />
//         <Features />
//         <AdvancedModules />
//         <Integrations />
//         <Pricing />
//          <FinalCTA />
//         <FAQ />
       
//         <Footer />
//       </main>
//     </>
//   )
// }

export default function App() {
  return (
    <div className="relative min-h-screen">

      {/* 🔥 Background Fluid Layer */}
      <FluidCursor />

      {/* 🔥 ALL Website Content Above It */}
      <div className="relative z-10">
        <Navbar />

        <main id="main">
          <Hero />
          <BrandSection />
          <CoreValue />
          <Features />
          <AdvancedModules />
          <Integrations />
          <Pricing />
          <FinalCTA />
          <FAQ />
          <Footer />
        </main>
      </div>

    </div>
  )
}
