import { useEffect, useRef } from "react";
import {
  ArrowRight,
  ChevronDown,
  Sparkles,
  Brain,
  Heart,
  Zap,
  Globe,
  Shield,
  Users,
  Check,
  Twitter,
  Instagram,
  Linkedin,
  Github,
} from "lucide-react";
import gsap from "gsap";
import { Link } from "react-router-dom";
import PageTransition from "../components/layout/PageTransition";
import Button from "../components/ui/Button";
import ScrollReveal from "../components/animations/ScrollReveal";
import meditation from "../assets/meditation.png";

const Landing = () => {
  const heroTextRef = useRef(null);
  const heroSubRef = useRef(null);
  const heroImageRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      heroTextRef.current,
      { y: 80, opacity: 0, filter: "blur(10px)" },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 1.2,
        ease: "power4.out",
        delay: 0.2,
      },
    )
      .fromTo(
        heroSubRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.8",
      )
      .fromTo(
        heroImageRef.current,
        { scale: 0.9, opacity: 0, y: 50 },
        { scale: 1, opacity: 1, y: 0, duration: 1.5, ease: "power2.out" },
        "-=1.0",
      );
  }, []);

  return (
    <PageTransition>
      <div className="relative w-full overflow-hidden bg-gray-50/50">
        {/* Animated Background Mesh */}
        <div className="absolute top-0 left-0 w-full h-[150vh] -z-10 pointer-events-none opacity-40">
          <div className="absolute top-0 right-[-10%] w-[800px] h-[800px] bg-purple-200/50 rounded-full blur-[120px] animate-float"></div>
          <div
            className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-blue-200/50 rounded-full blur-[100px] animate-float"
            style={{ animationDelay: "-2s" }}></div>
          <div
            className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-pink-100/50 rounded-full blur-[80px] animate-float"
            style={{ animationDelay: "-4s" }}></div>
        </div>

        {/* Hero Section - Split Layout */}
        <section className="min-h-[90vh] md:min-h-[95vh] flex items-center px-4 sm:px-6 md:px-12 max-w-7xl mx-auto pt-24 pb-16 md:pt-28 md:pb-20">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center w-full">
            {/* Left: Text */}
            <div className="max-w-2xl relative z-10 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-gray-200 text-sm font-medium text-gray-600 mb-8 backdrop-blur-sm shadow-sm">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Hackathon Prototype v1.0</span>
              </div>

              <h1
                ref={heroTextRef}
                className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter leading-[1] mb-8 text-gray-900">
                Turn chaos <br className="hidden sm:block" />
                into <span className="text-gradient-primary">calm.</span>
              </h1>

              <div ref={heroSubRef}>
                <p className="text-xl text-gray-600 mb-10 leading-relaxed font-light max-w-lg">
                  The first mental health tool that visualizes your stress as a
                  living aura. Regulate your digital wellbeing with real-time
                  biofeedback simulation.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-12">
                  <Button
                    id="t"
                    to="/explore"
                    className="shadow-xl shadow-primary/20">
                    Try Simulation <ArrowRight className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-gray-600 hover:bg-white/50">
                    How it Works
                  </Button>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-500 font-medium">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                        <img
                          src={`https://i.pravatar.cc/100?img=${i + 15}`}
                          alt="User"
                        />
                      </div>
                    ))}
                  </div>
                  <p>User rated 4.9/5 by student beta testers</p>
                </div>
              </div>
            </div>

            {/* Right: Simulation Preview Visual */}
            <div
              ref={heroImageRef}
              className="relative z-10 order-1 lg:order-2 flex items-center justify-center w-full px-4 sm:px-0">
              {/* This is a CSS composed "Mockup" of the app interface instead of a stock photo */}
              <div className="relative w-full max-w-md aspect-[4/5] bg-gray-900 rounded-[2rem] sm:rounded-[3rem] p-4 sm:p-6 shadow-2xl border-4 sm:border-8 border-gray-900 overflow-hidden ring-1 ring-white/10">
                {/* Fake Status Bar */}
                <div className="flex justify-between items-center text-white/50 text-[10px] sm:text-xs mb-4 sm:mb-6 px-2">
                  <span>9:41</span>
                  <div className="flex gap-1 sm:gap-1.5">
                    <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-white/20"></div>
                    <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-white/20"></div>
                  </div>
                </div>

                {/* App Content Preview */}
                <div className="h-full flex flex-col justify-between relative z-10">
                  {/* The Aura (CSS Gradient Animation) */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-full blur-[60px] opacity-80 animate-pulse"></div>
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white rounded-full mix-blend-overlay blur-[40px] animate-ping"
                    style={{ animationDuration: "3s" }}></div>

                  {/* Top Card */}
                  <div className="glass bg-white/10 p-3 sm:p-4 rounded-xl sm:rounded-2xl backdrop-blur-md border-white/10">
                    <div className="text-white/60 text-[10px] uppercase font-bold tracking-wider mb-1">
                      Current State
                    </div>
                    <div className="text-white text-xl sm:text-2xl font-bold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-400"></span>{" "}
                      Balanced
                    </div>
                  </div>

                  {/* Bottom Controls */}
                  <div className="space-y-3 mb-8">
                    <div className="glass bg-white/10 p-4 rounded-2xl flex items-center justify-between border-white/10">
                      <div className="flex items-center gap-3">
                        <Heart className="text-pink-400 w-5 h-5" />
                        <div className="text-white text-sm font-medium">
                          Heart Rate
                        </div>
                      </div>
                      <div className="text-white font-mono text-lg">72 bpm</div>
                    </div>
                    <div className="glass bg-white/10 p-4 rounded-2xl flex items-center justify-between border-white/10">
                      <div className="flex items-center gap-3">
                        <Brain className="text-blue-400 w-5 h-5" />
                        <div className="text-white text-sm font-medium">
                          Cognitive Load
                        </div>
                      </div>
                      <div className="text-white font-mono text-lg">32%</div>
                    </div>
                  </div>
                </div>

                {/* Reflection */}
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
              </div>

              {/* Decorative Back Elements */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-gradient-to-tr from-primary/20 to-blue-500/20 rounded-full blur-[100px]"></div>
            </div>
          </div>
        </section>

        {/* Features / Problem Section */}
        <section className="py-16 md:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <ScrollReveal>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                The <span className="text-primary">Invisible</span> Epidemic
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
                Modern digital life creates invisible stressors. We make them
                visible so you can fight back.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "The Scroll Loop",
                desc: "Endless feeds trick your brain into a state of constant, low-grade anxiety.",
                img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
              },
              {
                title: "Invisible Stress",
                desc: "We cant fix what we cant see. Stress builds up unnoticed until burnout hits.",
                img: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=800&auto=format&fit=crop",
              },
              {
                title: "Visual Therapy",
                desc: "MindBloom makes your emotions tangible, giving you control back instantly.",
                img: "https://images.unsplash.com/photo-1528319725582-ddc096101511?q=80&w=800&auto=format&fit=crop",
              },
            ].map((item, i) => (
              <ScrollReveal
                key={i}
                delay={i * 0.15}
                className="group rounded-[2rem] bg-white border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-2">
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/0 transition-colors duration-500 z-10 mix-blend-multiply"></div>
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 font-display text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed font-light text-lg">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Feature Showcase Grid */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="bg-gray-900 rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden">
              {/* Background Gradients */}
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full blur-[150px] opacity-20"></div>
              <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500 rounded-full blur-[150px] opacity-20"></div>

              <div className="relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                <div className="space-y-8 md:space-y-12">
                  <div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 font-display">
                      Science-backed <br />
                      <span className="text-primary-300">Biofeedback.</span>
                    </h2>
                    <p className="text-lg text-gray-400 leading-relaxed">
                      We don't just track data; we transform it into intuitive
                      art. Your HRV, screen time, and scroll speed fuel a
                      personalized "Mood Aura" that teaches your brain to
                      self-regulate.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-8">
                    {[
                      {
                        icon: Brain,
                        title: "Cognitive Load",
                        text: "Visualizes mental fog",
                      },
                      {
                        icon: Heart,
                        title: "HRV Proxy",
                        text: "Simulates biological stress",
                      },
                      {
                        icon: Globe,
                        title: "Community",
                        text: "15k+ mindful students",
                      },
                      {
                        icon: Shield,
                        title: "Private",
                        text: "Local-only data storage",
                      },
                    ].map((feat, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                          <feat.icon className="w-6 h-6 text-primary-300" />
                        </div>
                        <div>
                          <h3 className="font-bold mb-1">{feat.title}</h3>
                          <p className="text-sm text-gray-500">{feat.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button
                    to="/explore"
                    className="bg-white text-gray-900 hover:bg-gray-100 border-none">
                    Try the Simulator
                  </Button>
                </div>

                {/* Feature Image */}
                <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                  <img
                    src={meditation}
                    alt="Meditating"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity duration-700"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent p-8">
                    <div className="flex items-center gap-3 mb-2">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="font-bold">Daily Goal Reached</span>
                    </div>
                    <p className="text-sm text-gray-300">
                      "MindBloom helped me reclaim 2 hours of my day." — Alex,
                      17
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Statistics / Social Proof */}
        <section className="py-12 md:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
            {[
              { val: "15k+", label: "Active Users", icon: Users },
              { val: "4.5hr", label: "Time Saved/Week", icon: Zap },
              { val: "92%", label: "Stress Reduction", icon: Heart },
              { val: "#1", label: "Student Wellness App", icon: Globe },
            ].map((stat, i) => (
              <ScrollReveal
                key={i}
                delay={i * 0.1}
                className="text-center p-4 sm:p-6 md:p-10 bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 mx-auto mb-3 md:mb-6 text-primary" />
                <div className="text-xl sm:text-3xl lg:text-5xl font-extrabold text-gray-900 mb-1 md:mb-2 font-display">
                  {stat.val}
                </div>
                <div className="text-[8px] sm:text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-500">
                  {stat.label}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Redesigned Footer Section */}
        <footer className="bg-gray-900 text-white pt-24 pb-12 rounded-t-[3rem] mt-12 relative overflow-hidden">
          {/* Abstract Backgrounds */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] mix-blend-screen opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[150px] mix-blend-screen opacity-50"></div>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            {/* Main CTA */}
            <div className="flex flex-col lg:flex-row items-center justify-between pb-16 md:pb-24 border-b border-white/10 gap-10 lg:gap-12 text-center lg:text-left">
              <div className="max-w-2xl">
                <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6">
                  Ready to find <br className="hidden sm:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary">
                    your center?
                  </span>
                </h2>
                <p className="text-gray-400 text-base md:text-xl max-w-xl mx-auto lg:mx-0">
                  Join the movement of students reclaiming their attention span.
                  No ads. No tracking. Just peace.
                </p>
              </div>
              <div className="flex flex-col gap-4 w-full sm:w-auto">
                <Button
                  to="/explore"
                  className="bg-white text-gray-900 hover:scale-105 hover:bg-gray-100 px-8 md:px-10 py-4 md:py-5 text-lg md:text-xl">
                  Launch Studio
                </Button>
                <p className="text-center text-sm text-gray-500">
                  No login required for demo
                </p>
              </div>
            </div>

            {/* Footer Links */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 pt-16 mb-16">
              <div className="col-span-2 md:col-span-1">
                <div className="flex items-center gap-2 font-bold text-xl mb-6 justify-center md:justify-start">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-blue-500 rounded-lg flex items-center justify-center text-white">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  MindBloom
                </div>
                <p className="text-gray-500 text-sm leading-relaxed text-center md:text-left">
                  A student-led initiative to combat digital burnout through
                  biofeedback visualization.
                </p>
              </div>

              <div>
                <h4 className="font-bold mb-6">Product</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li>
                    <Link
                      to="/explore"
                      className="hover:text-white transition-colors">
                      Simulation
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/insights"
                      className="hover:text-white transition-colors">
                      Insights
                    </Link>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Methodology
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-6">Resources</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Teen Mental Health
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Digital Wellness Guide
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Research Papers
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-6">Connect</h4>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
              <p>© 2026 MindBloom Studio. Built for Hackathon.</p>
              <div className="flex gap-8">
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </PageTransition>
  );
};

export default Landing;
