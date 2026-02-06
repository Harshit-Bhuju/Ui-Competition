import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MoodAura from "../components/game/MoodAura";
import ExplorerMap from "../components/game/ExplorerMap";
import { Toaster, toast } from "react-hot-toast";
import { Timer, Heart, Zap, Award } from "lucide-react";

const MindBloomStudio = () => {
  const [stressLevel, setStressLevel] = useState(80); // 0 to 100, 100 is most chaotic
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes game
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [showTask, setShowTask] = useState(false);

  useEffect(() => {
    if (timeLeft > 0 && !isGameOver) {
      const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setIsGameOver(true);
      toast.success("Session complete! You've found your calm.");
    }
  }, [timeLeft, isGameOver]);

  const handleCollect = (itemType) => {
    setScore((prev) => prev + 10);
    setStressLevel((prev) => {
      const nextLevel = Math.max(0, prev - 15);
      if (nextLevel < 30 && !showTask) {
        setShowTask(true);
      }
      return nextLevel;
    });
  };

  const handleTaskComplete = () => {
    setShowTask(false);
    setStressLevel(0);
    setScore((prev) => prev + 50);
    toast.success("Amazing! Real-world calm achieved.");
  };

  return (
    <div className="relative min-h-screen bg-slate-950 overflow-hidden pt-24 pb-12 px-4 flex flex-col items-center">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* HUD */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-24 left-1/2 -translate-x-1/2 w-[95%] max-w-4xl z-40 bg-white/5 backdrop-blur-2xl p-4 rounded-3xl border border-white/10 shadow-2xl flex flex-wrap md:flex-nowrap justify-between items-center gap-6">
        <div className="flex items-center gap-4 text-white shrink-0">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">
              Time Remaining
            </span>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-2xl border border-white/5">
              <Timer
                className={`w-4 h-4 ${timeLeft < 30 ? "text-red-400 animate-pulse" : "text-primary"}`}
              />
              <span className="font-mono text-xl font-bold leading-none">
                {Math.floor(timeLeft / 60)}:
                {(timeLeft % 60).toString().padStart(2, "0")}
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">
              Blooms
            </span>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-2xl border border-white/5">
              <Award className="w-4 h-4 text-yellow-400" />
              <span className="text-xl font-bold leading-none">{score}</span>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full md:w-auto h-full px-4">
          <div className="flex justify-between items-end mb-1">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
              Chaos Meter
            </span>
            <span className="text-[10px] font-bold text-white/60">
              {stressLevel}%
            </span>
          </div>
          <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden border border-white/5">
            <motion.div
              className={`h-full bg-gradient-to-r from-cyan-400 via-yellow-400 to-red-500`}
              animate={{
                width: `${stressLevel}%`,
                filter: stressLevel > 70 ? "brightness(1.5)" : "brightness(1)",
              }}
              transition={{ type: "spring", stiffness: 50 }}
            />
          </div>
        </div>

        <button
          onClick={() => setStressLevel(80)}
          className="px-4 py-2 text-[10px] uppercase tracking-tighter text-white/40 hover:text-white transition-colors border border-white/10 rounded-xl hover:bg-white/5">
          Inject Chaos
        </button>
      </motion.div>

      {/* Central Mood Aura */}
      <div className="mt-20 md:mt-32 w-full flex justify-center scale-90 md:scale-100">
        <MoodAura stressLevel={stressLevel} />
      </div>

      {/* Explorer Map Title */}
      <div className="text-center mb-6 mt-12 z-20">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
          MindBloom Explorer
        </h2>
        <p className="text-white/40 text-sm max-w-md mx-auto italic">
          “A scattered mind finds peace in the smallest of blooms.”
        </p>
      </div>

      {/* Explorer Map */}
      <div className="w-full max-w-6xl z-20 px-4 mb-24">
        <ExplorerMap onCollect={handleCollect} stressLevel={stressLevel} />
      </div>

      {/* Micro-Break Task */}
      <AnimatePresence>
        {showTask && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-md">
            <div className="glass-card p-8 rounded-[2.5rem] border-2 border-primary/40 shadow-2xl relative overflow-hidden bg-slate-900/90 backdrop-blur-3xl group">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Zap className="w-24 h-24 text-primary" />
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/20 rounded-2xl">
                  <Wind className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white tracking-tight">
                  Harmony Break
                </h3>
              </div>
              <p className="text-white/80 mb-8 leading-relaxed text-lg">
                Close your eyes and take <strong>3 deep breaths</strong>.
                Reconnect with the present moment.
              </p>
              <button
                onClick={handleTaskComplete}
                className="w-full py-5 bg-gradient-to-r from-primary to-purple-500 text-white rounded-[1.5rem] font-bold text-lg hover:scale-[1.03] active:scale-[0.97] transition-all shadow-xl shadow-primary/30">
                Task Completed
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Over Overlay */}
      <AnimatePresence>
        {isGameOver && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xl">
            <div className="text-center p-12 glass rounded-[3rem] border border-white/10 max-w-sm">
              <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-primary animate-pulse" />
              </div>
              <h2 className="text-4xl font-display font-bold text-white mb-2">
                Well Done!
              </h2>
              <p className="text-white/60 mb-8">
                You've successfully transformed your stress into tranquility.
              </p>
              <div className="flex flex-col gap-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-1">
                    Final Score
                  </p>
                  <p className="text-4xl text-white font-display font-bold">
                    {score}
                  </p>
                </div>
                <button
                  onClick={() => window.location.reload()}
                  className="px-8 py-4 bg-white text-slate-950 rounded-2xl font-bold hover:bg-gray-100 transition-colors shadow-xl">
                  Bloom Again
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Toaster position="bottom-center" />
    </div>
  );
};

export default MindBloomStudio;
