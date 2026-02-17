import { useEffect, useRef } from "react";

export default function MouseBlob() {
  const blobRef = useRef(null);
    const mouseX = useRef(0);
  const mouseY = useRef(0);
  const blobX = useRef(0);
  const blobY = useRef(0);

  useEffect(() => {
    const blob = blobRef.current;

     const handleMouseMove = (e) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
    };

     window.addEventListener("mousemove", handleMouseMove);

     const animate = () => {
      // simple lerp for delay / smooth trailing
      blobX.current += (mouseX.current - blobX.current) * 0.014;
      blobY.current += (mouseY.current - blobY.current) * 0.014;

      blob.style.transform = `translate(${blobX.current}px, ${blobY.current}px) translate(-50%, -50%)`;

      requestAnimationFrame(animate);
    };
    animate();

  }, []);

  return (
    <div
      ref={blobRef}
      className="fixed top-0 left-0 w-[500px] h-[500px]
                 rounded-full pointer-events-none z-0
                 blur-[120px]"
      style={{
        background:
          "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(96,165,250,0.4), rgba(56,189,248,0.4))",
      }}
    />
  );
}