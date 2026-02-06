import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MoodAura from "../components/game/MoodAura";
import ExplorerMap from "../components/game/ExplorerMap";
import { Toaster, toast } from "react-hot-toast";
import { Timer, Heart, Zap, Award, Wind, Sparkles } from "lucide-react";

const MindBloomStudio = () => {
  const [secondsElapsed, setSecondsElapsed] = useState(0); // Count up
  const [score, setScore] = useState(0);
  const [petals, setPetals] = useState(() => {
    const saved = localStorage.getItem("mindbloom_petals");
    return saved ? parseInt(saved) : 450;
  });
  const [isGameOver, setIsGameOver] = useState(false);
  const [showTask, setShowTask] = useState(false);

  useEffect(() => {
    localStorage.setItem("mindbloom_petals", petals.toString());
  }, [petals]);

  // Timer logic (Unlimited)
  useEffect(() => {
    let timer;
    if (!isGameOver) {
      timer = setInterval(() => setSecondsElapsed((prev) => prev + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isGameOver]);

  // Handle task trigger (Every 2 minutes of play)
  useEffect(() => {
    if (
      secondsElapsed > 0 &&
      secondsElapsed % 120 === 0 &&
      !showTask &&
      !isGameOver
    ) {
      setShowTask(true);
    }
  }, [secondsElapsed, showTask, isGameOver]);

  const handleCollect = (itemType) => {
    setScore((prev) => prev + 10);
    setPetals((prev) => prev + 10);
  };

  const handleTaskComplete = () => {
    setShowTask(false);
    setScore((prev) => prev + 50);
    setPetals((prev) => prev + 50);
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
        className="fixed top-20 sm:top-24 left-1/2 -translate-x-1/2 w-[92%] sm:w-[95%] max-w-4xl z-40 bg-white/5 backdrop-blur-2xl p-2.5 sm:p-4 rounded-xl sm:rounded-3xl border border-white/10 shadow-2xl flex flex-row justify-between items-center gap-2 sm:gap-6">
        <div className="flex items-center gap-1.5 sm:gap-4 text-white overflow-x-auto no-scrollbar py-1">
          <div className="flex flex-col min-w-[55px] sm:min-w-0 shrink-0">
            <span className="text-[7px] sm:text-[10px] uppercase tracking-widest text-white/40 font-bold mb-0.5 sm:mb-1">
              Time
            </span>
            <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 bg-white/10 rounded-lg sm:rounded-2xl border border-white/5">
              <Timer className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
              <span className="font-mono text-xs sm:text-xl font-bold leading-none">
                {Math.floor(secondsElapsed / 60)}:
                {(secondsElapsed % 60).toString().padStart(2, "0")}
              </span>
            </div>
          </div>
          <div className="flex flex-col min-w-[55px] sm:min-w-0 shrink-0">
            <span className="text-[7px] sm:text-[10px] uppercase tracking-widest text-white/40 font-bold mb-0.5 sm:mb-1">
              Blooms
            </span>
            <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 bg-white/10 rounded-lg sm:rounded-2xl border border-white/5">
              <Award className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400" />
              <span className="text-xs sm:text-xl font-bold leading-none">
                {score}
              </span>
            </div>
          </div>
          <div className="flex flex-col min-w-[55px] sm:min-w-0 shrink-0">
            <span className="text-[7px] sm:text-[10px] uppercase tracking-widest text-white/40 font-bold mb-0.5 sm:mb-1">
              Petals
            </span>
            <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 bg-white/10 rounded-lg sm:rounded-2xl border border-white/5">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" />
              <span className="text-xs sm:text-xl font-bold leading-none">
                {petals}
              </span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0">
          <button
            onClick={() => setIsGameOver(true)}
            className="px-3 sm:px-6 py-2 sm:py-3 text-[9px] sm:text-xs uppercase tracking-tighter text-primary border border-primary/30 rounded-lg sm:rounded-2xl hover:bg-primary/10 transition-all font-black shadow-lg shadow-primary/10">
            Finish
          </button>
        </div>
      </motion.div>

      <div className="mt-20 md:mt-32 w-full flex justify-center scale-90 md:scale-100">
        <MoodAura stressLevel={0} />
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

      <div className="w-full max-w-6xl z-20 px-4 mb-24">
        <ExplorerMap onCollect={handleCollect} stressLevel={0} />
      </div>

      {/* Micro-Break Task */}
      <AnimatePresence>
        {showTask && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            className="fixed bottom-6 sm:bottom-12 left-1/2 -translate-x-1/2 z-50 w-[92%] sm:w-[95%] max-w-md">
            <div className="glass-card p-5 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] border-2 border-primary/40 shadow-2xl relative overflow-hidden bg-slate-900/90 backdrop-blur-3xl group">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Zap className="w-16 sm:w-24 h-16 sm:h-24 text-primary" />
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 sm:p-3 bg-primary/20 rounded-xl sm:rounded-2xl">
                  <Wind className="w-5 sm:w-6 h-5 sm:h-6 text-primary" />
                </div>
                <h3 className="text-lg sm:text-2xl font-display font-bold text-white tracking-tight">
                  Harmony Break
                </h3>
              </div>
              <p className="text-white/80 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-lg">
                Close your eyes and take <strong>3 deep breaths</strong>.
                Reconnect with the present moment.
              </p>
              <button
                onClick={handleTaskComplete}
                className="w-full py-3.5 sm:py-5 bg-gradient-to-r from-primary to-purple-500 text-white rounded-xl sm:rounded-[1.5rem] font-bold text-sm sm:text-lg hover:scale-[1.03] active:scale-[0.97] transition-all shadow-xl shadow-primary/30">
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xl p-4">
            <div className="text-center p-8 sm:p-12 glass rounded-[2rem] sm:rounded-[3rem] border border-white/10 max-w-sm w-full">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-primary animate-pulse" />
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-white mb-2">
                Well Done!
              </h2>
              <p className="text-xs sm:text-base text-white/60 mb-6 sm:mb-8">
                You've successfully transformed your stress into tranquility.
              </p>
              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="p-3 sm:p-4 bg-white/5 rounded-xl sm:rounded-2xl border border-white/5">
                  <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mb-1">
                    Total Petals
                  </p>
                  <p className="text-2xl sm:text-4xl text-white font-display font-bold">
                    {petals}
                  </p>
                </div>
                <button
                  onClick={() => window.location.reload()}
                  className="px-6 py-3 sm:px-8 sm:py-4 bg-white text-slate-950 rounded-xl sm:rounded-2xl font-bold hover:bg-gray-100 transition-colors shadow-xl text-sm sm:text-base">
                  Bloom Again
                </button>
                <button
                  onClick={() => (window.location.href = "/quests")}
                  className="px-6 py-3 sm:px-8 sm:py-4 bg-primary/20 text-white rounded-xl sm:rounded-2xl font-bold hover:bg-primary/40 transition-colors border border-primary/20 text-sm sm:text-base">
                  Go to Quests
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
