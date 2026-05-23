"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroAnimation() {
  const [show, setShow] = useState(true);
  const [phase, setPhase] = useState(0); // 0=letters, 1=expand, 2=done

  useEffect(() => {
    // Check if already shown this session
    if (sessionStorage.getItem("intro_shown")) {
      setShow(false);
      return;
    }
    const t1 = setTimeout(() => setPhase(1), 1800);
    const t2 = setTimeout(() => setPhase(2), 2400);
    const t3 = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("intro_shown", "1");
    }, 2800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const letters = ["P", "R", "A", "T", "H", "A", "M", "E", "S", "H"];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#020617] overflow-hidden"
        >
          {/* Background grid */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(34,211,238,1) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          {/* Expanding circle */}
          <AnimatePresence>
            {phase >= 1 && (
              <motion.div
                initial={{ scale: 0, opacity: 0.6 }}
                animate={{ scale: 40, opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600"
              />
            )}
          </AnimatePresence>

          {/* Letters */}
          <div className="relative flex items-center gap-1">
            {phase < 1 ? (
              letters.map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4, ease: "easeOut" }}
                  className="text-4xl md:text-6xl font-black text-white tracking-widest"
                  style={{
                    textShadow: "0 0 20px rgba(34,211,238,0.5)",
                  }}
                >
                  {letter}
                </motion.span>
              ))
            ) : (
              <motion.div
                initial={{ scale: 1 }}
                animate={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-600"
              >
                <span className="text-4xl font-black text-dark-900">PT</span>
              </motion.div>
            )}
          </div>

          {/* Tagline */}
          {phase < 1 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-1/3 text-slate-500 text-sm tracking-[0.3em] uppercase font-mono"
            >
              Full Stack Developer
            </motion.p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
