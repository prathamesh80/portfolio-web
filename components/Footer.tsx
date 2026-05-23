"use client";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiHeart } from "react-icons/fi";
import { SiHackerrank } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center font-bold text-dark-900 text-xs font-mono">
              PT
            </div>
            <span className="font-bold text-white">
              Prathamesh<span className="gradient-text">.</span>
            </span>
          </motion.div>

          {/* Links */}
          <div className="flex items-center gap-4">
            {[
              { icon: FiGithub, href: "https://github.com/prathamesh80", label: "GitHub" },
              { icon: FiLinkedin, href: "https://linkedin.com/in/prathameshthakur02/", label: "LinkedIn" },
              { icon: SiHackerrank, href: "https://www.hackerrank.com/profile/prathamesht500", label: "HackerRank" },
              { icon: FiMail, href: "mailto:prathamesh8086@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -2 }}
                title={label}
                className="w-9 h-9 rounded-lg glass border border-white/5 flex items-center justify-center text-slate-500 hover:text-cyan-400 hover:border-cyan-400/20 transition-all"
              >
                <Icon size={15} />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-slate-500 text-xs flex items-center gap-1.5">
            Built with <FiHeart size={12} className="text-red-400" /> using{" "}
            <span className="text-cyan-400">Next.js</span> &{" "}
            <span className="text-purple-400">Claude AI</span>
          </p>
        </div>

        <div className="mt-6 pt-6 border-t border-white/5 text-center">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} Prathamesh Thakur. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
