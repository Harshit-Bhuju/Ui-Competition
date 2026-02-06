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
      <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-20">
          <h1 className="text-4xl md:text-6xl font-bold mb-8">Your Impact</h1>
          <p className="text-xl text-gray-600 max-w-2xl">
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
        <ScrollReveal className="bg-gray-900 text-white rounded-[3rem] p-8 md:p-16 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>

          <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8">
                The MindBloom Shift
              </h2>
              <div className="space-y-8">
                <div className="flex gap-6 items-start opacity-50">
                  <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 shrink-0">
                    <TrendingDown />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-red-400 mb-2">
                      Before
                    </h3>
                    <p className="leading-relaxed">
                      Mindless scrolling, increased cortisol, social anxiety,
                      and 4.5 hours of lost time daily.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 shrink-0">
                    <ArrowUpRight />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-green-400 mb-2">
                      After
                    </h3>
                    <p className="text-lg leading-relaxed">
                      Conscious breaks, visual biofeedback, regulated mood, and
                      renewed focus.
                    </p>
                  </div>
                </div>
              </div>

              <Button
                id="t"
                to="/explore"
                className="mt-16 bg-white text-gray-900 hover:bg-gray-100 shadow-xl shadow-white/10">
                Advance
              </Button>
            </div>

            <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 h-full flex flex-col justify-between">
              <h3 className="text-lg font-medium mb-8 text-gray-200">
                Weekly Stress Levels
              </h3>
              {/* Simple CSS Chart */}
              <div className="flex items-end gap-4 md:gap-6 h-64 px-2">
                {metrics.weeklyStress.map((item, i) => (
                  <div
                    key={i}
                    className="flex-1 h-full flex flex-col gap-4 group">
                    <div className="relative flex-1 w-full bg-white/5 rounded-2xl overflow-hidden shadow-inner border border-white/5">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${item.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.2,
                          delay: 0.1 + i * 0.1,
                          ease: [0.33, 1, 0.68, 1],
                        }}
                        className={`absolute bottom-0 w-full rounded-t-xl ${
                          item.level > 50
                            ? "bg-gradient-to-t from-red-500/80 to-red-400"
                            : "bg-gradient-to-t from-primary/80 to-primary-300"
                        }`}
                      />

                      {/* Glow effect on hover */}
                      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-300" />
                    </div>
                    <span className="text-[10px] md:text-xs text-center text-gray-400 font-bold uppercase tracking-wider group-hover:text-white transition-colors">
                      {item.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </PageTransition>
  );
};

export default Insights;
