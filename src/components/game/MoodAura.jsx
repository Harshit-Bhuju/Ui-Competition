import React from "react";
import { motion } from "framer-motion";

const MoodAura = ({ stressLevel }) => {
  // Map stress 0-100 to colors and animation speeds
  // Stress 100: Red, Chaotic, Fast
  // Stress 0: Blue/Green, Calm, Slow

  const isChaotic = stressLevel > 50;
  const speed = (stressLevel / 100) * 2 + 0.5; // 0.5s to 2.5s duration

  const auraColors = [
    `rgba(255, 50, 50, ${stressLevel / 100})`, // Chaos Red
    `rgba(100, 255, 100, ${(100 - stressLevel) / 100})`, // Calm Green
    `rgba(50, 100, 255, ${(100 - stressLevel) / 100})`, // Calm Blue
  ];

  return (
    <div className="relative w-full h-[300px] flex items-center justify-center pointer-events-none">
      {/* Background Glow */}
      <motion.div
        className="absolute w-80 h-80 rounded-full blur-[80px]"
        animate={{
          scale: [1, 1.2, 1],
          backgroundColor: isChaotic
            ? "rgba(239, 68, 68, 0.2)"
            : "rgba(59, 130, 246, 0.2)",
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Main Aura Rings */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-white/20"
          animate={{
            width: [200 + i * 40, 250 + i * 50, 200 + i * 40],
            height: [200 + i * 40, 250 + i * 50, 200 + i * 40],
            rotate: [0, 180 * (i + 1), 360 * (i + 1)],
            scale: [1, 1.1 + i * 0.1, 1],
            borderColor:
              i === 0
                ? isChaotic
                  ? "rgba(239, 68, 68, 0.4)"
                  : "rgba(59, 130, 246, 0.4)"
                : isChaotic
                  ? "rgba(248, 113, 113, 0.2)"
                  : "rgba(96, 165, 250, 0.2)",
            borderWidth: isChaotic ? 2 : 1,
          }}
          transition={{
            duration: 5 / speed,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* Particle Emitted from Center */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`p-${i}`}
          className={`absolute w-2 h-2 rounded-full ${isChaotic ? "bg-red-400" : "bg-cyan-400"}`}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{
            x: Math.cos(i * 30 * (Math.PI / 180)) * 150,
            y: Math.sin(i * 30 * (Math.PI / 180)) * 150,
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 2 / speed,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "circOut",
          }}
        />
      ))}

      {/* Central "Soul" Sphere */}
      <motion.div
        className={`w-24 h-24 rounded-full shadow-2xl relative z-10`}
        style={{
          background: isChaotic
            ? "radial-gradient(circle, #ef4444 0%, #7f1d1d 100%)"
            : "radial-gradient(circle, #22d3ee 0%, #1e40af 100%)",
          boxShadow: isChaotic
            ? "0 0 40px rgba(239, 68, 68, 0.6)"
            : "0 0 40px rgba(34, 211, 238, 0.6)",
        }}
        animate={{
          scale: isChaotic ? [1, 1.1, 1] : [1, 1.05, 1],
          rotate: isChaotic ? [0, 10, -10, 0] : [0, 5, -5, 0],
        }}
        transition={{
          duration: isChaotic ? 0.3 : 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}>
        {/* Blooming effect when calm */}
        {!isChaotic && (
          <motion.div
            className="absolute inset-0 bg-white/30 rounded-full blur-md"
            animate={{ scale: [1, 1.8, 1], opacity: [0, 0.5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        )}
      </motion.div>
    </div>
  );
};

export default MoodAura;
