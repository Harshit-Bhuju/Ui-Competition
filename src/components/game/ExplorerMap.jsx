import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CollectibleItem from "./CollectibleItem";

const ExplorerMap = ({ onCollect, stressLevel }) => {
  const [items, setItems] = useState([]);

  const itemTypes = [
    { type: "seed", color: "bg-green-400", label: "Mood Seed" },
    { type: "spirit", color: "bg-purple-400", label: "Stress Spirit" },
    { type: "bubble", color: "bg-blue-300", label: "Bubble of Calm" },
    { type: "lantern", color: "bg-orange-400", label: "Floating Lantern" },
    { type: "crystal", color: "bg-cyan-300", label: "Mini Crystal" },
  ];

  const spawnItem = () => {
    const newItem = {
      id: Date.now() + Math.random(),
      x: 10 + Math.random() * 80, // 10% to 90%
      y: 10 + Math.random() * 80,
      ...itemTypes[Math.floor(Math.random() * itemTypes.length)],
      collected: false,
    };
    setItems((prev) => [...prev, newItem]);
  };

  useEffect(() => {
    // Initial items
    for (let i = 0; i < 12; i++) spawnItem();

    // Spawn new items periodically (Faster)
    const interval = setInterval(() => {
      setItems((prev) => {
        if (prev.length < 20) {
          const newItem = {
            id: Date.now() + Math.random(),
            x: 10 + Math.random() * 80,
            y: 10 + Math.random() * 80,
            ...itemTypes[Math.floor(Math.random() * itemTypes.length)],
            collected: false,
          };
          return [...prev, newItem];
        }
        return prev;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const handleItemClick = (id, type) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    onCollect(type);
  };

  return (
    <div className="relative w-full aspect-square md:aspect-[21/9] min-h-[300px] sm:min-h-[400px] bg-slate-900 rounded-[1.5rem] sm:rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl group cursor-crosshair">
      {/* Map Grid/Texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Floating Light Rays */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-[-50%] w-[100px] h-[200%] bg-gradient-to-b from-transparent via-white/5 to-transparent"
            style={{ left: `${i * 25}%`, rotate: "25deg" }}
            animate={{ x: [-100, 200], opacity: [0, 0.5, 0] }}
            transition={{ duration: 10, repeat: Infinity, delay: i * 2 }}
          />
        ))}
      </div>

      <AnimatePresence mode="popLayout">
        {items.map((item) => (
          <CollectibleItem
            key={item.id}
            item={item}
            onClick={() => handleItemClick(item.id, item.type)}
            isChaotic={stressLevel > 50}
          />
        ))}
      </AnimatePresence>

      <div className="absolute bottom-8 left-8 flex items-center gap-3 pointer-events-none glass px-4 py-2 rounded-full border border-white/10 opacity-60 group-hover:opacity-100 transition-opacity">
        <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
        <span className="text-[10px] uppercase tracking-widest text-white/80 font-bold">
          Explorer Active
        </span>
      </div>
    </div>
  );
};

export default ExplorerMap;
