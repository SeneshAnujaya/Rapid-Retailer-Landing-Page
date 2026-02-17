import NeiraLogo from '../assets/neira.png';
import MrKottuLogo from '../assets/mrkottulogo.png';

const brands = [
  // "/logos/google.svg",
  // "/logos/microsoft.svg",
  // "/logos/amazon.svg",
  // "/logos/meta.svg",
  // "/logos/netflix.svg",
  // "/logos/spotify.svg",
  NeiraLogo,
  MrKottuLogo,
    NeiraLogo,
  MrKottuLogo,
    NeiraLogo,
  MrKottuLogo,
    NeiraLogo,
  MrKottuLogo
];



const BrandSection = () => {
  return (
    <section className="relative overflow-hidden py-12">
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
        <div className="flex w-[150%] animate-brand-slide hover:[animation-play-state:paused]">
          {[...brands, ...brands].map((logo, i) => (
            <div
              key={i}
              className="flex w-[16.666%] items-center justify-center"
            >
              <img
                src={logo}
                alt="brand"
                className="h-8 opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandSection;