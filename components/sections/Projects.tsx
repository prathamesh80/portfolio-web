"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiGithub, FiExternalLink, FiCalendar } from "react-icons/fi";
import {
  SiMongodb, SiExpress, SiReact, SiNodedotjs, SiMysql,
  SiJavascript, SiHtml5, SiCss,
} from "react-icons/si";
import Tilt from "react-parallax-tilt";

const projects = [
  {
    title: "SCORE-GO",
    subtitle: "Personalized Cricket Scoring Website",
    period: "Feb 2025 – May 2025",
    description:
      "A full-featured cricket scoring platform that automates live match scoring, reducing manual effort by 80%. Features live streaming integration, detailed scorecards, and a robust backend handling 500+ matches.",
    highlights: [
      "Automated cricket scoring — 80% less manual effort",
      "Backend handles 500+ matches with efficient data storage",
      "Live streaming + detailed scorecards → 75% more engagement",
    ],
    tech: [
      { name: "Express.js", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
      { name: "JavaScript", icon: SiJavascript },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
    ],
    github: "https://github.com/prathamesh80",
    color: "cyan",
    emoji: "🏏",
    featured: true,
  },
  {
    title: "Copy Catch",
    subtitle: "Code Plagiarism Detection System",
    period: "Sep 2025 – Dec 2025",
    description:
      "An intelligent web-based plagiarism detection system for Python and Jupyter assignments. Uses multiple similarity algorithms for robust, accurate detection with bulk upload support and visual reports.",
    highlights: [
      "Multi-metric detection: Jaccard, TF-IDF, Levenstein, Divergence",
      "Supports bulk uploads for batch processing",
      "Similarity visualization + automated report generation",
    ],
    tech: [
      { name: "React", icon: SiReact },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "MySQL", icon: SiMysql },
    ],
    github: "https://github.com/prathamesh80",
    color: "purple",
    emoji: "🔍",
    featured: true,
  },
  {
    title: "Work Buddy",
    subtitle: "Student-Centric Job Portal",
    period: "Nov 2024 – Jan 2025",
    description:
      "A job portal built specifically for students, connecting them with internships, freelance gigs, and local part-time opportunities. Features skill-based job matching and application tracking.",
    highlights: [
      "Student-focused: internships, freelance & part-time jobs",
      "Skill-based tailored job discovery",
      "Application tracking based on skills and schedules",
    ],
    tech: [
      { name: "React", icon: SiReact },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
    ],
    github: "https://github.com/prathamesh80",
    color: "indigo",
    emoji: "💼",
    featured: false,
  },
];

const colorConfig: Record<string, { border: string; text: string; bg: string; glow: string }> = {
  cyan: {
    border: "border-cyan-400/20",
    text: "text-cyan-400",
    bg: "bg-cyan-400/10",
    glow: "hover:shadow-cyan-400/20",
  },
  purple: {
    border: "border-purple-400/20",
    text: "text-purple-400",
    bg: "bg-purple-400/10",
    glow: "hover:shadow-purple-400/20",
  },
  indigo: {
    border: "border-indigo-400/20",
    text: "text-indigo-400",
    bg: "bg-indigo-400/10",
    glow: "hover:shadow-indigo-400/20",
  },
};

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase">
            What I&apos;ve built
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {projects.map((project, i) => {
            const c = colorConfig[project.color];
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
              >
                <Tilt
                  tiltMaxAngleX={5}
                  tiltMaxAngleY={5}
                  glareEnable={true}
                  glareMaxOpacity={0.08}
                  glareColor="#22d3ee"
                  glarePosition="all"
                  glareBorderRadius="16px"
                  transitionSpeed={1500}
                  className={`glass border ${c.border} rounded-2xl p-6 md:p-8 card-hover hover:shadow-xl ${c.glow} transition-all duration-300`}
                >
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Left */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{project.emoji}</span>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-white font-black text-xl">{project.title}</h3>
                            {project.featured && (
                              <span className={`text-xs px-2 py-0.5 rounded-full ${c.bg} ${c.text} font-medium`}>
                                Featured
                              </span>
                            )}
                          </div>
                          <p className={`text-sm ${c.text} font-medium`}>{project.subtitle}</p>
                        </div>
                      </div>
                      <div className={`flex items-center gap-1.5 text-xs text-slate-500 ${c.text}/60`}>
                        <FiCalendar size={12} />
                        <span>{project.period}</span>
                      </div>
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-2 mb-5">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-slate-300">
                          <span className={`${c.text} mt-0.5 flex-shrink-0`}>▸</span>
                          {h}
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <div
                          key={t.name}
                          className={`flex items-center gap-1.5 px-3 py-1 rounded-full ${c.bg} border ${c.border} text-xs font-medium text-slate-300`}
                        >
                          <t.icon size={12} />
                          {t.name}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right — Actions */}
                  <div className="flex lg:flex-col gap-3 lg:justify-start">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl glass border ${c.border} ${c.text} text-sm font-medium hover:${c.bg} transition-all`}
                    >
                      <FiGithub size={16} />
                      GitHub
                    </motion.a>
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl ${c.bg} border ${c.border} ${c.text} text-sm font-medium transition-all`}
                    >
                      <FiExternalLink size={16} />
                      Live Demo
                    </motion.a>
                  </div>
                </div>
                </Tilt>
              </motion.div>
            );
          })}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-10"
        >
          <a
            href="https://github.com/prathamesh80"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-cyan-400/20 text-cyan-400 text-sm font-medium hover:bg-cyan-400/10 transition-all"
          >
            <FiGithub size={16} />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
