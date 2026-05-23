"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiAward, FiUsers, FiCalendar, FiStar } from "react-icons/fi";

const positions = [
  {
    role: "Public Relations Officer",
    org: "WCE ACM Student Chapter",
    location: "WCE Sangli",
    period: "Apr 2024 – Mar 2025",
    color: "cyan",
    icon: "🎯",
    highlights: [
      "Led impactful tech events, workshops, and competitions",
      "Increased chapter participation by 40%",
      "Organised DSA Launchpad 5.0 — 2-day workshop on Sorting & Searching",
      "Managed PR strategy and community outreach",
    ],
  },
  {
    role: "Management Team Member",
    org: "EESA (Electrical Engineering Students Association)",
    location: "Government Polytechnic, Jalgaon",
    period: "Jun 2021 – Apr 2023",
    color: "purple",
    icon: "⚡",
    highlights: [
      "Pioneered strategies and workshops as a core team member",
      "Engaged 100+ students in learning initiatives",
      "Organized technical and cultural events",
      "Developed leadership and event management skills",
    ],
  },
];

const achievements = [
  {
    title: "DSA Launchpad 5.0",
    desc: "Organised a 2-day workshop conducting insightful sessions on Sorting and Searching algorithms",
    icon: "🚀",
    color: "cyan",
  },
  {
    title: "Google Solution Challenge 2024",
    desc: "Submitted a solution under the Sustainable Development theme — Google's global developer competition",
    icon: "🌍",
    color: "green",
  },
  {
    title: "HackerRank Profile",
    desc: "Active competitive programmer with solved challenges across multiple domains",
    icon: "💻",
    color: "purple",
  },
];

const colorConfig: Record<string, { border: string; text: string; bg: string; dot: string }> = {
  cyan: { border: "border-cyan-400/20", text: "text-cyan-400", bg: "bg-cyan-400/10", dot: "bg-cyan-400" },
  purple: { border: "border-purple-400/20", text: "text-purple-400", bg: "bg-purple-400/10", dot: "bg-purple-400" },
  green: { border: "border-green-400/20", text: "text-green-400", bg: "bg-green-400/10", dot: "bg-green-400" },
};

export default function Leadership() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="leadership" className="section-padding relative">
      <div className="absolute top-0 left-1/2 w-72 h-72 bg-cyan-500/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase">
            Beyond the code
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2">
            Leadership & <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Positions */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {positions.map((pos, i) => {
            const c = colorConfig[pos.color];
            return (
              <motion.div
                key={pos.role}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className={`glass border ${c.border} rounded-2xl p-6 card-hover`}
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className={`w-12 h-12 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center text-2xl flex-shrink-0`}>
                    {pos.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-bold text-base leading-tight">{pos.role}</h3>
                    <p className={`${c.text} text-sm font-medium mt-0.5`}>{pos.org}</p>
                    <div className="flex items-center gap-3 mt-1.5 text-slate-500 text-xs">
                      <span className="flex items-center gap-1">
                        <FiCalendar size={11} />
                        {pos.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <FiUsers size={11} />
                        {pos.location}
                      </span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2">
                  {pos.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-slate-300">
                      <span className={`w-1.5 h-1.5 rounded-full ${c.dot} mt-1.5 flex-shrink-0`} />
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
            <FiAward className="text-cyan-400" />
            Awards & Achievements
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {achievements.map((ach, i) => {
              const c = colorConfig[ach.color];
              return (
                <motion.div
                  key={ach.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  className={`glass border ${c.border} rounded-2xl p-5 card-hover text-center`}
                >
                  <div className="text-3xl mb-3">{ach.icon}</div>
                  <h4 className={`font-bold text-sm ${c.text} mb-2`}>{ach.title}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">{ach.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Education Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12"
        >
          <h3 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
            <FiStar className="text-purple-400" />
            Education
          </h3>
          <div className="space-y-4">
            {[
              {
                degree: "B.Tech in Computer Science & Engineering",
                institution: "Walchand College of Engineering, Sangli",
                score: "7.3 CGPA",
                year: "2023 – 2026",
                color: "cyan",
              },
              {
                degree: "Diploma in Electrical Engineering",
                institution: "Government Polytechnic, Jalgaon",
                score: "70.00%",
                year: "2020 – 2023",
                color: "purple",
              },
              {
                degree: "Class X",
                institution: "Maharana Pratap Vidyalay, Bhusawal",
                score: "86.50%",
                year: "2019 – 2020",
                color: "indigo",
              },
            ].map((edu, i) => {
              const c = colorConfig[edu.color] || colorConfig.cyan;
              return (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                  className={`glass border ${c.border} rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
                >
                  <div>
                    <p className="text-white font-semibold text-sm">{edu.degree}</p>
                    <p className="text-slate-400 text-xs mt-0.5">{edu.institution}</p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className={`px-3 py-1 rounded-full ${c.bg} ${c.text} text-xs font-bold`}>
                      {edu.score}
                    </span>
                    <span className="text-slate-500 text-xs">{edu.year}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
