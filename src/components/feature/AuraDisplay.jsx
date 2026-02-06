import { motion } from "framer-motion";

const AuraDisplay = ({ intensity, color, state }) => {
  // Map intensity (0-100) to animation properties
  const speed = Math.max(0.2, 2 - intensity / 50); // Higher intensity = faster
  const scale = 1 + intensity / 200;
  const blur = 60 + intensity / 5;

  return (
    <div className="relative w-full h-[400px] flex items-center justify-center overflow-hidden">
      {/* Core Aura */}
      <motion.div
        className="absolute w-64 h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-70"
        animate={{
          scale: [1, scale, 1],
          opacity: [0.7, 0.9, 0.7],
          rotate: [0, 90, 180, 270, 360],
          borderRadius: ["50%", "40% 60%", "60% 40%", "50%"],
        }}
        transition={{
          duration: speed * 4,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          backgroundColor: color,
        }}
      />

      {/* Secondary Aura Layer for depth */}
      <motion.div
        className="absolute w-80 h-80 rounded-full mix-blend-multiply filter blur-[80px] opacity-50"
        animate={{
          scale: [1.2, 0.8, 1.2],
          x: [-20, 20, -20],
          y: [-20, 20, -20],
        }}
        transition={{
          duration: speed * 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          backgroundColor: color,
        }}
      />

      {/* State Text Overlay */}
      <div className="z-10 text-center">
        <motion.h2
          key={state}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold tracking-tight text-white drop-shadow-lg">
          {state}
        </motion.h2>
        <p className="text-white/80 font-medium tracking-widest uppercase text-sm mt-2">
          Intensity: {intensity}%
        </p>
      </div>
    </div>
  );
};

export default AuraDisplay;
