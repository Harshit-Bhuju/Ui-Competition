import React from "react";
import { motion } from "framer-motion";
import { Sprout, Ghost, Circle, Lamp, Diamond } from "lucide-react";

const CollectibleItem = ({ item, onClick, isChaotic }) => {
  const getIcon = () => {
    switch (item.type) {
      case "seed":
        return <Sprout className="w-5 h-5 text-green-400" />;
      case "spirit":
        return <Ghost className="w-5 h-5 text-red-400" />;
      case "bubble":
        return <Circle className="w-6 h-6 text-blue-300" />;
      case "lantern":
        return <Lamp className="w-5 h-5 text-orange-400" />;
      case "crystal":
        return <Diamond className="w-5 h-5 text-cyan-300" />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: 1,
        left: `${item.x}%`,
        top: `${item.y}%`,
      }}
      exit={{ scale: 2, opacity: 0, filter: "blur(10px)" }}
      whileHover={{ scale: 1.2, zIndex: 10 }}
      onClick={onClick}
      className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-3 rounded-full glass border border-white/20 shadow-lg active:scale-90 transition-transform ${isChaotic ? "shadow-red-500/20" : "shadow-cyan-500/20"}`}>
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: isChaotic ? [-5, 5, -5] : [0, 0, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}>
        {getIcon()}
      </motion.div>

      {/* Decorative Glow */}
      <motion.div
        className={`absolute inset-0 rounded-full blur-md -z-10`}
        animate={{
          opacity: [0.2, 0.5, 0.2],
          scale: [1, 1.5, 1],
        }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ backgroundColor: "currentColor" }}
      />
    </motion.div>
  );
};

export default CollectibleItem;
