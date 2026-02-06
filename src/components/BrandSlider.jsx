import { useEffect, useRef } from "react";
import gsap from "gsap";

const brands = [
  "/logos/google.svg",
  "/logos/microsoft.svg",
  "/logos/amazon.svg",
  "/logos/meta.svg",
  "/logos/netflix.svg",
  "/logos/spotify.svg",
];

export default function BrandSlider() {
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const items = track.children;

      const totalWidth = Array.from(items).reduce(
        (sum, el) => sum + el.offsetWidth,
        0
      );

      gsap.to(track, {
        x: `-${totalWidth / 2}px`,
        duration: 30,
        ease: "none",
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative overflow-hidden py-16">
      <p className="mb-10 text-center text-sm font-medium text-sky-400">
        Trusted by modern teams
      </p>

      <div className="relative overflow-hidden">
        {/* fades */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-bg-light to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-bg-light to-transparent" />

        {/* track */}
        <div
          ref={trackRef}
          className="flex w-max items-center gap-16"
        >
          {[...brands, ...brands].map((logo, i) => (
            <img
              key={i}
              src={logo}
              className="h-10 opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
              alt="brand"
            />
          ))}
        </div>
      </div>
    </section>
  );
}