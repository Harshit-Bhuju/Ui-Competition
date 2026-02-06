import { motion } from "framer-motion";

const AuraDisplay = ({ intensity, color, state }) => {
  // Map intensity (0-100) to animation properties
  const speed = Math.max(0.5, 3 - intensity / 40); // Higher intensity = faster
  const scale = 1 + intensity / 150;
  const blur = 40 + intensity / 4;

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Background Pulse */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          backgroundColor: [color, "rgba(0,0,0,0)", color],
        }}
        transition={{
          duration: speed * 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Core Aura */}
      <motion.div
        className="absolute w-3/4 h-3/4 rounded-full mix-blend-screen filter blur-[60px] opacity-60"
        animate={{
          scale: [1, scale, 1],
          opacity: [0.5, 0.8, 0.5],
          rotate: [0, 90, 180, 270, 360],
          borderRadius: ["50%", "45% 55%", "55% 45%", "50%"],
        }}
        transition={{
          duration: speed * 3,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          backgroundColor: color,
        }}
      />

      {/* Secondary Aura Layer for depth */}
      <motion.div
        className="absolute w-full h-full rounded-full mix-blend-plus-lighter filter blur-[100px] opacity-40"
        animate={{
          scale: [1.1, 0.9, 1.1],
          x: [-30, 30, -30],
          y: [-30, 30, -30],
        }}
        transition={{
          duration: speed * 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          backgroundColor: color,
        }}
      />

      {/* State Text Overlay */}
      <div className="z-10 text-center px-4">
        <motion.div
          key={state}
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col items-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] mb-2 font-display">
            {state}
          </h2>
          <div className="h-px w-12 bg-white/30 mb-4" />
          <p className="text-white/70 font-display tracking-[0.2em] uppercase text-xs font-semibold">
            Metric Intensity{" "}
            <span className="text-white ml-2">{intensity}%</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default AuraDisplay;
