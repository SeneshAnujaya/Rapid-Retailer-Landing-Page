import { useEffect } from "react";
import fluidCursor from "../hooks/useFluidCursor";

const FluidCursor = () => {
  useEffect(() => {
    const cleanup = fluidCursor();
    return cleanup;
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <canvas id="fluid" className="w-screen h-screen" />
    </div>
  );
};

export default FluidCursor;