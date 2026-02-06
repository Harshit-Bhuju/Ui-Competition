import { motion } from "framer-motion";
import PageTransition from "../components/layout/PageTransition";
import ScrollReveal from "../components/animations/ScrollReveal";
import CountUp from "../components/animations/CountUp";
import Button from "../components/ui/Button";
import { metrics } from "../data/mockData";
import { ArrowUpRight, TrendingDown, Clock, Smile, Heart } from "lucide-react";

const Insights = () => {
  const Card = ({ title, value, icon, subtext, color }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1">
      <div
        className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 bg-${color}-50 text-${color}-600`}>
        {icon}
      </div>
      <h3 className="text-gray-500 font-medium mb-2">{title}</h3>
      <div className="text-4xl font-bold mb-2">{value}</div>
      <p className="text-sm text-green-600 flex items-center gap-1">
        <ArrowUpRight className="w-4 h-4" /> {subtext}
      </p>
    </motion.div>
  );

  return (
    <PageTransition>
      <div className="min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div className="mb-12 sm:mb-20">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-8">
            Your Impact
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl">
            See how visualizing your stress translates to real-world calmness.
            The data doesn't lie.
          </p>
        </div>

        {/* Hero Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          <ScrollReveal delay={0.1} className="w-full">
            <Card
              title="Students Helped"
              value={<CountUp end={metrics.users_helped} duration={2500} />}
              icon={<Smile className="text-blue-500" />}
              subtext="Top 1% growth"
              color="blue"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="w-full">
            <Card
              title="Daily Doomscrolling"
              value={
                <CountUp
                  end={metrics.doomscrolling.after.hours}
                  decimals={1}
                  suffix="hrs"
                />
              }
              icon={<TrendingDown className="text-green-500" />}
              subtext="Down from 4.5hrs"
              color="green"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.3} className="w-full">
            <Card
              title="Satisfaction Score"
              value={
                <CountUp
                  end={metrics.satisfaction.after}
                  decimals={1}
                  suffix="/5"
                />
              }
              icon={<Smile className="text-yellow-500" />}
              subtext="+48% increase"
              color="yellow"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.4} className="w-full">
            <Card
              title="Stress Reduction"
              value={<CountUp end={metrics.stress_reduction} suffix="%" />}
              icon={<Heart className="text-purple-500" />}
              subtext="Verified by EEG"
              color="purple"
            />
          </ScrollReveal>
        </div>

        {/* Before / After Section */}
        <ScrollReveal className="bg-gray-900 text-white rounded-[3rem] p-8 md:p-16 overflow-hidden relative border border-white/5">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full blur-[120px] opacity-10 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500 rounded-full blur-[100px] opacity-10 translate-y-1/2 -translate-x-1/2"></div>

          <div className="relative z-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 md:mb-12 font-display leading-tight">
                The MindBloom <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-blue-300">
                  Impact Shift
                </span>
              </h2>
              <div className="space-y-8">
                <div className="flex gap-6 items-start opacity-40 hover:opacity-100 transition-opacity group">
                  <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 shrink-0 border border-red-500/20 group-hover:scale-110 transition-transform">
                    <TrendingDown className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-red-400 mb-2">
                      Before MindBloom
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                      Mindless scrolling, increased cortisol levels, and an
                      average of 4.5 hours of focus lost daily.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6 items-start group">
                  <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400 shrink-0 border border-green-500/20 group-hover:scale-110 transition-transform">
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-green-400 mb-2">
                      After MindBloom
                    </h3>
                    <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                      Conscious digital consumption, visual biofeedback, and 92%
                      reported stress reduction.
                    </p>
                  </div>
                </div>
              </div>

              <Button
                to="/explore"
                variant="primary"
                className="mt-12 sm:mt-16 bg-white text-gray-900 hover:bg-white/90 shadow-2xl shadow-primary/20 w-full sm:w-auto px-10 py-4 h-auto font-bold uppercase tracking-widest text-xs">
                Visualize Now
              </Button>
            </div>

            <div className="lg:col-span-7 bg-white/[0.03] backdrop-blur-2xl rounded-[2rem] p-6 sm:p-10 border border-white/10 flex flex-col justify-between relative overflow-hidden h-full min-h-[400px]">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">
                  7-Day Stress Analysis
                </h3>
                <div className="flex gap-4 text-[10px] font-bold uppercase text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-red-500" /> High
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-primary" /> Normal
                  </div>
                </div>
              </div>

              <div className="relative flex-1 flex gap-4 sm:gap-6">
                {/* Y-Axis Labels */}
                <div className="flex flex-col justify-between text-[10px] font-bold text-gray-600 pb-8 uppercase tracking-tighter">
                  <span>100%</span>
                  <span>50%</span>
                  <span>0%</span>
                </div>

                {/* Chart Grid */}
                <div className="flex-1 flex items-end gap-2 sm:gap-4 h-64 px-2 relative">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8">
                    <div className="w-full h-px bg-white/5" />
                    <div className="w-full h-px bg-white/5 border-dashed border-white/5" />
                    <div className="w-full h-px bg-white/5" />
                  </div>

                  {metrics.weeklyStress.map((item, i) => (
                    <div
                      key={i}
                      className="flex-1 h-full flex flex-col gap-4 group relative z-10">
                      <div className="relative flex-1 w-full bg-white/5 rounded-xl overflow-hidden shadow-inner hover:bg-white/10 transition-colors cursor-pointer">
                        <motion.div
                          initial={{ height: 0 }}
                          whileInView={{ height: `${item.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1.5,
                            delay: 0.2 + i * 0.1,
                            ease: [0.33, 1, 0.68, 1],
                          }}
                          className={`absolute bottom-0 w-full rounded-t-lg shadow-[0_-5px_20px_rgba(0,0,0,0.3)] ${
                            item.level > 50
                              ? "bg-gradient-to-t from-red-600/90 to-red-400"
                              : "bg-gradient-to-t from-primary/90 to-primary-400"
                          }`}>
                          {/* Intensity Indicator on Bar */}
                          <div className="absolute top-2 inset-x-0 text-[8px] font-bold text-white text-center opacity-0 group-hover:opacity-100 transition-opacity">
                            {item.level}%
                          </div>
                        </motion.div>
                      </div>
                      <span className="text-[10px] text-center text-gray-500 font-bold uppercase tracking-widest group-hover:text-white transition-colors">
                        {item.day}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </PageTransition>
  );
};

export default Insights;
