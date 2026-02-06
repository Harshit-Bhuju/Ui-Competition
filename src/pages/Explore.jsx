import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RefreshCw,
  Zap,
  Wind,
  AlertTriangle,
  Smartphone,
  Brain,
  Activity,
} from "lucide-react";
import toast from "react-hot-toast";
import PageTransition from "../components/layout/PageTransition";
import Button from "../components/ui/Button";
import AuraDisplay from "../components/feature/AuraDisplay";
import BrainActivity from "../components/feature/BrainActivity";
import HeartMonitor from "../components/feature/HeartMonitor";
import { moods } from "../data/mockData";

const DoomFeed = ({ intensity }) => {
  const duration = Math.max(0.2, 5 - intensity / 20);
  const blur = Math.min(10, intensity / 10);
  const opacity = Math.min(0.8, intensity / 100);

  return (
    <div className="relative w-full h-full bg-gray-900 overflow-hidden border border-gray-800 shadow-inner">
      <div
        className="absolute inset-0 z-20 pointer-events-none mix-blend-overlay transition-colors duration-300"
        style={{ backgroundColor: `rgba(255, 0, 0, ${opacity})` }}
      />
      <div className="flex flex-col gap-3 p-4 absolute inset-x-0">
        <motion.div
          animate={{ y: [0, -1000] }}
          transition={{ repeat: Infinity, ease: "linear", duration: duration }}
          className="flex flex-col gap-3"
          style={{ filter: `blur(${blur}px)` }}>
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="bg-gray-800 p-3 rounded-lg flex gap-3 opacity-50">
              <div className="w-10 h-10 bg-gray-700 rounded-full shrink-0" />
              <div className="w-full space-y-2">
                <div className="h-3 bg-gray-700 rounded w-3/4" />
                <div className="h-3 bg-gray-700 rounded w-1/2" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
      <div className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none">
        {intensity > 80 && (
          <div className="bg-red-500/90 text-white px-3 py-1 text-xs rounded-full font-bold animate-pulse flex items-center gap-2 shadow-lg">
            <AlertTriangle className="w-3 h-3" /> OVERLOAD
          </div>
        )}
      </div>
    </div>
  );
};

const Explore = () => {
  const [currentMood, setCurrentMood] = useState(
    moods.find((m) => m.id === "stressed"),
  );
  const [intensity, setIntensity] = useState(60);
  const [isDetoxing, setIsDetoxing] = useState(false);

  // Background gradient shift based on mood
  const moodGradients = {
    anxious: "from-orange-100 to-red-100",
    stressed: "from-orange-50 to-amber-50",
    neutral: "from-gray-50 to-slate-50",
    calm: "from-blue-50 to-cyan-50",
    zen: "from-violet-50 to-indigo-50",
  };

  const handleMoodSelect = (mood) => {
    setCurrentMood(mood);
    setIntensity(mood.intensity);
    toast.dismiss();
    toast.success(`Active mood: ${mood.label}`, {
      icon: "✨",
      style: { borderRadius: "1rem" },
    });
  };

  const simulateDoomscroll = () => {
    if (intensity < 100) {
      setIntensity((prev) => Math.min(prev + 15, 100));
      if (intensity > 60 && currentMood.id !== "anxious") {
        setCurrentMood(moods.find((m) => m.id === "anxious"));
        toast("Cortisol Spiking!", {
          icon: "⚠️",
          style: { background: "#FEF2F2", color: "#B91C1C" },
        });
      }
    } else {
      const container = document.getElementById("app-container");
      if (container) {
        container.animate(
          [
            { transform: "translateX(-5px)" },
            { transform: "translateX(5px)" },
            { transform: "translateX(0)" },
          ],
          { duration: 200 },
        );
      }
    }
  };

  const activateDetox = () => {
    setIsDetoxing(true);
    toast.loading("Stabilizing aura...", { duration: 1500 });

    const interval = setInterval(() => {
      setIntensity((prev) => {
        if (prev <= 10) {
          clearInterval(interval);
          setIsDetoxing(false);
          setCurrentMood(moods.find((m) => m.id === "zen"));
          toast.success("Hormones Regulated: Normal", {
            duration: 3000,
            icon: "🌿",
          });
          return 10;
        }
        return prev - 3;
      });
    }, 60);
  };

  return (
    <PageTransition>
      <div
        id="app-container"
        className={`min-h-screen pt-24 pb-12 px-6 md:px-12 transition-colors duration-1000 bg-gradient-to-br ${moodGradients[currentMood.id] || "from-white to-gray-50"}`}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12 items-start h-full">
          {/* Left Panel: Control Modules (5/12 grid) */}
          <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-500 mb-6 shadow-sm">
                <Smartphone className="w-4 h-4" /> Simulation Deck
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 font-display leading-tight text-gray-900">
                Visualize the <br />{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                  Hidden Impact.
                </span>
              </h1>
              <p className="text-gray-600 text-lg leading-relaxed">
                See how digital chaos physically alters your emotional aura. Use
                the simulator below to experience the shift.
              </p>
            </motion.div>

            {/* Mood Selector Pill */}
            <div className="glass p-2 rounded-[2rem] flex flex-wrap gap-2 shadow-sm bg-white/40">
              {moods.map((mood) => (
                <button
                  key={mood.id}
                  onClick={() => handleMoodSelect(mood)}
                  className={`px-4 py-2 rounded-full transition-all duration-300 font-medium text-sm flex items-center gap-2 ${
                    currentMood.id === mood.id
                      ? "bg-gray-900 text-white shadow-lg scale-105"
                      : "hover:bg-white/60 text-gray-600"
                  }`}>
                  <div
                    className={`w-2 h-2 rounded-full ${currentMood.id === mood.id ? "bg-white" : ""}`}
                    style={{
                      backgroundColor:
                        currentMood.id === mood.id ? "white" : mood.color,
                    }}
                  />
                  {mood.label}
                </button>
              ))}
            </div>

            {/* Simulator Dashboard */}
            <div className="glass p-6 rounded-[2rem] border border-white/60 shadow-xl shadow-gray-200/50 bg-white/60 backdrop-blur-xl relative overflow-hidden group">
              <div
                className={`absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 transition-opacity duration-500 ${intensity > 70 ? "opacity-100" : "opacity-0"}`}
              />

              <div className="relative z-10 space-y-6">
                {/* Dashboard Grid */}
                <div className="grid grid-cols-2 gap-4 h-48">
                  {/* 1. Doom Feed */}
                  <div className="col-span-1 rounded-2xl overflow-hidden relative">
                    <div className="absolute top-2 left-2 z-30 text-[10px] font-bold text-gray-400 uppercase bg-black/50 px-2 py-0.5 rounded backdrop-blur">
                      Feed
                    </div>
                    <DoomFeed intensity={intensity} />
                  </div>

                  {/* 2. Bio Metrics Column */}
                  <div className="col-span-1 flex flex-col gap-4">
                    {/* Brain */}
                    <div className="flex-1 bg-gray-900 rounded-2xl overflow-hidden relative border border-gray-800">
                      <div className="absolute top-2 left-2 z-10 text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
                        <Brain className="w-3 h-3" /> Load
                      </div>
                      <BrainActivity intensity={intensity} />
                    </div>
                    {/* Heart */}
                    <div className="flex-1 bg-gray-900 rounded-2xl overflow-hidden relative border border-gray-800">
                      <div className="absolute top-2 left-2 z-10 text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
                        <Activity className="w-3 h-3" /> bpm
                      </div>
                      <HeartMonitor intensity={intensity} />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-8 sm:mt-12">
                  <Button
                    onClick={simulateDoomscroll}
                    variant="outline"
                    className="w-full border-red-200 bg-red-50 text-red-600 hover:bg-red-100 hover:border-red-300 hover:scale-[1.02] active:scale-95 py-6">
                    <span className="flex flex-col items-center py-1">
                      <Zap className="w-6 h-6 mb-1" />
                      <span className="text-sm font-bold uppercase tracking-tight">
                        Stress
                      </span>
                    </span>
                  </Button>

                  <Button
                    onClick={activateDetox}
                    disabled={isDetoxing}
                    className={`w-full border-none shadow-lg text-white transition-all 
                        ${isDetoxing ? "bg-blue-400" : "bg-gradient-to-br from-blue-500 to-primary hover:shadow-primary/40"}
                      `}>
                    <span className="flex flex-col items-center py-1">
                      {isDetoxing ? (
                        <RefreshCw className="w-6 h-6 mb-1 animate-spin" />
                      ) : (
                        <Wind className="w-6 h-6 mb-1" />
                      )}
                      <span className="text-sm font-bold uppercase tracking-tight">
                        {isDetoxing ? "Reset" : "Calm"}
                      </span>
                    </span>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Visualization (7/12 grid) */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex justify-center h-full items-center py-8 lg:py-0">
            <div className="relative w-full aspect-square max-w-[320px] sm:max-w-[450px] lg:max-w-[600px]">
              <div className="absolute inset-0 bg-gray-900 rounded-full shadow-2xl scale-95 border-[12px] border-white/20 backdrop-blur">
                <div className="absolute inset-2 bg-black rounded-full overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30"></div>
                  <AnimatePresence mode="wait">
                    <AuraDisplay
                      key={currentMood.id}
                      intensity={intensity}
                      color={currentMood.color}
                      state={currentMood.label}
                    />
                  </AnimatePresence>
                  <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20 animate-[spin_60s_linear_infinite]">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="30%"
                      fill="none"
                      stroke="white"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx="50%"
                      cy="50%"
                      r="45%"
                      fill="none"
                      stroke="white"
                      strokeWidth="1"
                      strokeDasharray="10 10"
                    />
                  </svg>
                </div>
              </div>

              <motion.div
                className="absolute -right-2 sm:right-0 top-1/4 glass p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-xl z-30 min-w-[120px]"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}>
                <div className="text-[10px] text-gray-500 font-bold uppercase mb-1 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  Cortex Load
                </div>
                <div className="text-xl sm:text-2xl font-bold text-gray-800">
                  {30 + Math.round(intensity * 0.7)}%
                </div>
              </motion.div>

              <motion.div
                className="absolute -left-2 sm:left-0 bottom-1/4 glass p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-xl z-30 min-w-[120px]"
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}>
                <div className="text-[10px] text-gray-500 font-bold uppercase mb-1 flex items-center gap-1.5">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${intensity > 50 ? "bg-red-500" : "bg-green-500"}`}
                  />
                  Stress Level
                </div>
                <div
                  className={`text-xl sm:text-2xl font-bold ${intensity > 50 ? "text-red-500" : "text-green-500"}`}>
                  {intensity > 70
                    ? "Critical"
                    : intensity > 40
                      ? "Elevated"
                      : "Balanced"}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Explore;
