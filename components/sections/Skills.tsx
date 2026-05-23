"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  SiJavascript, SiPython, SiReact, SiNodedotjs, SiExpress, SiMongodb,
  SiMysql, SiHtml5, SiCss, SiGit, SiGithub, SiPostman, SiTailwindcss,
  SiVercel, SiNextdotjs,
} from "react-icons/si";
import { FaJava, FaDatabase } from "react-icons/fa";
import { TbBrandVscode } from "react-icons/tb";
import { SiGooglegemini } from "react-icons/si";

const skillCategories = [
  {
    title: "Languages",
    color: "cyan",
    skills: [
      { name: "JavaScript", icon: SiJavascript, level: 85, color: "#F7DF1E" },
      { name: "Java", icon: FaJava, level: 80, color: "#ED8B00" },
      { name: "Python", icon: SiPython, level: 75, color: "#3776AB" },
      { name: "SQL", icon: SiMysql, level: 78, color: "#4479A1" },
    ],
  },
  {
    title: "Frontend",
    color: "purple",
    skills: [
      { name: "React.js", icon: SiReact, level: 88, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, level: 75, color: "#ffffff" },
      { name: "HTML5", icon: SiHtml5, level: 92, color: "#E34F26" },
      { name: "CSS3 / Tailwind", icon: SiTailwindcss, level: 85, color: "#06B6D4" },    ],
  },
  {
    title: "Backend & DB",
    color: "indigo",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, level: 82, color: "#339933" },
      { name: "Express.js", icon: SiExpress, level: 82, color: "#ffffff" },
      { name: "MongoDB", icon: SiMongodb, level: 80, color: "#47A248" },
      { name: "MySQL / Oracle", icon: FaDatabase, level: 75, color: "#F80000" },
    ],
  },
  {
    title: "Tools & AI",
    color: "green",
    skills: [
      { name: "Git & GitHub", icon: SiGithub, level: 85, color: "#ffffff" },
      { name: "VS Code", icon: TbBrandVscode, level: 90, color: "#007ACC" },
      { name: "Postman", icon: SiPostman, level: 80, color: "#FF6C37" },
      { name: "Claude AI", icon: SiGooglegemini, level: 88, color: "#a855f7" },
    ],
  },
];

const techBadges = [
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express", icon: SiExpress, color: "#ffffff" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "Java", icon: FaJava, color: "#ED8B00" },
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", icon: SiCss, color: "#1572B6" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#ffffff" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37" },
  { name: "Vercel", icon: SiVercel, color: "#ffffff" },
  { name: "VS Code", icon: TbBrandVscode, color: "#007ACC" },
  { name: "Oracle", icon: FaDatabase, color: "#F80000" },
];

const colorMap: Record<string, string> = {
  cyan: "from-cyan-400 to-cyan-600",
  purple: "from-purple-400 to-purple-600",
  indigo: "from-indigo-400 to-indigo-600",
  green: "from-green-400 to-green-600",
};

const borderMap: Record<string, string> = {
  cyan: "border-cyan-400/20",
  purple: "border-purple-400/20",
  indigo: "border-indigo-400/20",
  green: "border-green-400/20",
};

const textMap: Record<string, string> = {
  cyan: "text-cyan-400",
  purple: "text-purple-400",
  indigo: "text-indigo-400",
  green: "text-green-400",
};

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase">
            What I work with
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2">
            Skills & <span className="gradient-text">Tech Stack</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Skill Categories */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              className={`glass border ${borderMap[cat.color]} rounded-2xl p-6 card-hover`}
            >
              <h3 className={`font-bold text-sm uppercase tracking-wider mb-5 ${textMap[cat.color]}`}>
                {cat.title}
              </h3>
              <div className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <skill.icon size={14} style={{ color: skill.color }} />
                        <span className="text-slate-300 text-xs font-medium">{skill.name}</span>
                      </div>
                      <span className={`text-xs font-mono ${textMap[cat.color]}`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1.2, delay: 0.5 + ci * 0.1 + si * 0.08, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${colorMap[cat.color]}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Badges Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="text-center text-slate-500 text-sm mb-6 uppercase tracking-widest font-mono">
            Full Tech Arsenal
          </p>
          <div className="relative overflow-hidden">
            <div className="flex gap-4 animate-[marquee_25s_linear_infinite]">
              {[...techBadges, ...techBadges].map((tech, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 flex items-center gap-2 glass border border-white/5 rounded-xl px-4 py-2.5"
                >
                  <tech.icon size={18} style={{ color: tech.color }} />
                  <span className="text-slate-300 text-sm font-medium whitespace-nowrap">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* AI Dev Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 glass border border-purple-400/20 rounded-2xl p-6 md:p-8"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="text-5xl">🤖</div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-white font-bold text-xl mb-2">
                AI-Assisted Development
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                I leverage cutting-edge AI tools including{" "}
                <span className="text-purple-400 font-semibold">Claude by Anthropic</span>,{" "}
                <span className="text-cyan-400 font-semibold">GitHub Copilot</span>, and{" "}
                <span className="text-green-400 font-semibold">Google Gemini</span> to accelerate
                development workflows, generate boilerplate, debug complex issues, and architect
                scalable solutions — delivering 3x faster results without compromising quality.
              </p>
            </div>
            <div className="flex gap-3">
              {["Claude", "Copilot", "Gemini"].map((tool) => (
                <div
                  key={tool}
                  className="px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-400/20 text-purple-300 text-xs font-medium"
                >
                  {tool}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
