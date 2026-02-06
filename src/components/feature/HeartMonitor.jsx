import { motion } from "framer-motion";

const HeartMonitor = ({ intensity }) => {
  // Intensity 0-100
  // Higher intensity = faster beat, lower variance (stress response)

  // Calculate BPM proxy
  const bpm = 60 + intensity * 1.2; // 60 -> 180 BPM
  const duration = 60 / bpm;

  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-black/90 rounded-xl border border-gray-800">
      <div className="absolute inset-x-0 bottom-0 top-0 bg-[linear-gradient(90deg,transparent_0%,rgba(0,255,0,0.1)_50%,transparent_100%)] animate-[scan_2s_linear_infinite]" />

      <svg className="w-full h-24" preserveAspectRatio="none">
        <motion.path
          d="M 0 50 L 10 50 L 15 20 L 20 80 L 25 50 L 40 50 L 45 20 L 50 80 L 55 50 L 70 50 L 75 20 L 80 80 L 85 50 L 100 50"
          fill="none"
          stroke={intensity > 80 ? "#ef4444" : "#22c55e"}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, x: -100 }}
          animate={{
            pathLength: [0, 1, 0],
            x: [0, 0, 0], // Just keeping it simple for now, simulated ECG
          }}
          transition={{
            duration: duration,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Static grid */}
        <path
          d="M0 25 H100 M0 50 H100 M0 75 H100"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="0.5"
        />
        <path
          d="M25 0 V100 M50 0 V100 M75 0 V100"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="0.5"
        />
      </svg>

      <div className="absolute top-2 right-2 font-mono text-xs text-white/70">
        BPM:{" "}
        <span
          className={`${intensity > 80 ? "text-red-500 animate-pulse" : "text-green-500"}`}>
          {Math.floor(bpm)}
        </span>
      </div>
    </div>
  );
};

export default HeartMonitor;
