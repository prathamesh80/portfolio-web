"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const down = () => setClicking(true);
    const up = () => setClicking(false);
    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);

    // Detect hoverable elements
    const addHover = () => setHovering(true);
    const removeHover = () => setHovering(false);
    const hoverEls = document.querySelectorAll("a, button, [role='button']");
    hoverEls.forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, []);

  // Smooth trail
  useEffect(() => {
    const timeout = setTimeout(() => {
      setTrail(pos);
    }, 80);
    return () => clearTimeout(timeout);
  }, [pos]);

  if (typeof window === "undefined") return null;

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>

      {/* Main dot */}
      <motion.div
        animate={{
          x: pos.x - 6,
          y: pos.y - 6,
          scale: clicking ? 0.6 : hovering ? 1.5 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 800, damping: 35, mass: 0.3 }}
        className="fixed top-0 left-0 w-3 h-3 rounded-full bg-cyan-400 z-[9999] pointer-events-none mix-blend-difference"
        style={{ boxShadow: "0 0 10px rgba(34,211,238,0.8)" }}
      />

      {/* Trailing ring */}
      <motion.div
        animate={{
          x: trail.x - 18,
          y: trail.y - 18,
          scale: clicking ? 0.8 : hovering ? 1.8 : 1,
          opacity: visible ? 0.5 : 0,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 25, mass: 0.5 }}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-cyan-400/60 z-[9998] pointer-events-none"
        style={{ boxShadow: "0 0 15px rgba(34,211,238,0.2)" }}
      />
    </>
  );
}
