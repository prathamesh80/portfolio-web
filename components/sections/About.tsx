"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiCode, FiCpu, FiZap, FiAward } from "react-icons/fi";
import Image from "next/image";

const stats = [
  { label: "Projects Built", value: "3+", icon: FiCode },
  { label: "Tech Stack", value: "10+", icon: FiCpu },
  { label: "CGPA", value: "7.3", icon: FiAward },
  { label: "Events Led", value: "5+", icon: FiZap },
];

const interests = ["Cricket 🏏", "Travelling ✈️", "Spirituality 🧘", "Music 🎵", "Socializing 🤝"];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="section-padding relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase">
            Get to know me
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Avatar + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col items-center gap-8"
          >
            {/* Avatar / Photo */}
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400/30"
                style={{ margin: "-12px" }}
              />
              {/* Hexagon photo frame */}
              <div className="relative w-48 h-48 animate-float">
                <div
                  className="w-full h-full overflow-hidden bg-gradient-to-br from-cyan-400 via-purple-500 to-indigo-600 flex items-center justify-center"
                  style={{
                    clipPath: "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)",
                  }}
                >
                  <Image
                    src="/prathamesh.jpeg"
                    alt="Prathamesh Thakur"
                    width={192}
                    height={192}
                    className="w-full h-full object-cover"
                    style={{
                      clipPath: "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)",
                    }}
                    onError={(e) => {
                      // Fallback to initials if photo not found
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  {/* Fallback initials */}
                  <span className="absolute text-5xl font-black text-white/90">PT</span>
                </div>
              </div>
              {/* Floating badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-2 -right-4 glass border border-cyan-400/30 rounded-xl px-3 py-1.5 text-xs font-semibold text-cyan-400"
              >
                🚀 MERN Dev
              </motion.div>
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute -bottom-2 -left-4 glass border border-purple-400/30 rounded-xl px-3 py-1.5 text-xs font-semibold text-purple-400"
              >
                🤖 AI Builder
              </motion.div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
              {stats.map(({ label, value, icon: Icon }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="glass border border-cyan-400/10 rounded-2xl p-4 text-center card-hover"
                >
                  <Icon className="text-cyan-400 mx-auto mb-2" size={20} />
                  <div className="text-2xl font-black gradient-text">{value}</div>
                  <div className="text-slate-400 text-xs mt-1">{label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p className="text-lg">
                I&apos;m{" "}
                <span className="text-white font-semibold">Prathamesh Thakur</span>, a passionate
                Computer Science student at{" "}
                <span className="text-cyan-400 font-medium">
                  Walchand College of Engineering, Sangli
                </span>{" "}
                (B.Tech CSE, 2023–26).
              </p>
              <p>
                I specialize in building full-stack web applications using the{" "}
                <span className="text-cyan-400 font-medium">MERN stack</span> and love turning
                complex problems into elegant, user-friendly solutions. My journey started with
                Electrical Engineering (Diploma, 70%) and evolved into a deep passion for software
                development.
              </p>
              <p>
                What sets me apart is my approach to development — I leverage{" "}
                <span className="text-purple-400 font-medium">AI tools like Claude</span> to
                accelerate development, write better code, and build smarter applications. I believe
                AI-assisted development is the future, and I&apos;m already living it.
              </p>
              <p>
                As the{" "}
                <span className="text-cyan-400 font-medium">
                  Public Relations Officer at WCE ACM Student Chapter
                </span>
                , I led tech events and workshops that increased participation by 40%, proving that
                I&apos;m not just a coder — I&apos;m a leader and communicator.
              </p>
            </div>

            {/* Interests */}
            <div>
              <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
                Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, i) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + i * 0.08 }}
                    className="px-3 py-1.5 rounded-full glass border border-purple-400/20 text-purple-300 text-sm"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* AI Dev Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="glass border border-cyan-400/20 rounded-2xl p-4 flex items-start gap-3"
            >
              <span className="text-2xl">🤖</span>
              <div>
                <p className="text-white font-semibold text-sm">AI-Powered Developer</p>
                <p className="text-slate-400 text-xs mt-1">
                  I build web applications using AI tools including{" "}
                  <span className="text-cyan-400">Claude by Anthropic</span> for code generation,
                  architecture design, and problem-solving — delivering faster, smarter solutions.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
