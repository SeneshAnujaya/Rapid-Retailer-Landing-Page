import Barasti from '../assets/Logos/Barasti.png';
import CavaBeach from '../assets/Logos/cavaBeach.png';
import MrKottu from '../assets/Logos/mrkottulogo.png';
import DPMotors from '../assets/Logos/DP_Motors.png';
import Fryday from '../assets/Logos/Fryday.png';
import GrandKalundewa from '../assets/Logos/grandkalundewa.png';
import Ibeach from '../assets/Logos/iBeach.png';
import kalabalan from '../assets/Logos/kalabalan.png';
import MassPhone from '../assets/Logos/Mass_Phone.png';
import MayFashion from '../assets/Logos/May_Fashion.png';
import MetroMobiles from '../assets/Logos/Metro_Mobiles.png';
import MobileMart from '../assets/Logos/Mobile_Mart.png';
import MrPet from '../assets/Logos/Mr.Prt.png';
import OnetellMobile from '../assets/Logos/Onetell_Mobile.png';
import PhoneCareKandy from '../assets/Logos/Phone_Care_Kandy.png';
import PizzaParadise from '../assets/Logos/pizza_Paradise.png';
import RoyalFood from '../assets/Logos/Royal_Food.png';
import Senofey from '../assets/Logos/Senofey_Clothing.png';
import Talking_Fingers from '../assets/Logos/Talking_Fingers.png';

 

const brands = [
  Barasti,
  CavaBeach,
  DPMotors,
  Fryday,
  GrandKalundewa,
  Ibeach,
  MrKottu,
  kalabalan,
  MassPhone,
  MayFashion,
  MetroMobiles,
  MobileMart,
  MrPet,
  OnetellMobile,
  PhoneCareKandy,
  PizzaParadise,
  RoyalFood,
  Senofey,
  Talking_Fingers,
];


const BrandSection = () => {
  return (
    <section className="relative overflow-hidden bg-white/30 py-12 pb-16">
      {/* Title */}
      {/* <div className="mb-10 text-center">
        <p className="text-sm font-medium text-sky-400">
          Trusted by modern teams
        </p>
      </div> */}

      {/* Marquee */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-bg-light to-transparent" />

        {/* Right fade */}
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-bg-light to-transparent" />

        {/* Track */}
        {/* <div className="flex w-[150%] animate-brand-slide hover:[animation-play-state:paused]">
          {[...brands, ...brands].map((logo, i) => (
            <div
              key={i}
              className="flex w-[25%] items-center justify-center gap-32 border border-red-500"
            >
              <img
                src={logo}
                alt="brand"
                className="min-w-full h-20 opacity-80 transition duration-300 hover:opacity-100 hover:grayscale-0"
              />
            </div>
          ))}
        </div> */}

  <div className="overflow-hidden w-full">
  <div className="flex animate-brand-slide hover:[animation-play-state:paused] gap-14">
    {[...brands, ...brands].map((logo, i) => (
      <div
        key={i}
        className="flex items-center justify-center shrink-0"
      >
        <img
          src={logo}
          alt="brand"
          className="h-20 w-auto object-contain grayscale opacity-70 hover:opacity-100 transition duration-300 hover:grayscale-0"
        />
      </div>
    ))}
  </div>
</div>

      </div>
    </section>
  );
};

export default BrandSection;