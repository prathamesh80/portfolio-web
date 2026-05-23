"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiSend, FiMapPin } from "react-icons/fi";
import { SiHackerrank } from "react-icons/si";
import toast from "react-hot-toast";
import emailjs from "@emailjs/browser";

const contactInfo = [
  {
    icon: FiMail,
    label: "Email",
    value: "prathamesh8086@gmail.com",
    href: "mailto:prathamesh8086@gmail.com",
    color: "cyan",
  },
  {
    icon: FiPhone,
    label: "Phone",
    value: "+91-8623032550",
    href: "tel:+918623032550",
    color: "purple",
  },
  {
    icon: FiMapPin,
    label: "Location",
    value: "Sangli, Maharashtra, India",
    href: "#",
    color: "indigo",
  },
];

const socialLinks = [
  { icon: FiGithub, href: "https://github.com/prathamesh80", label: "GitHub" },
  { icon: FiLinkedin, href: "https://linkedin.com/in/prathameshthakur02/", label: "LinkedIn" },
  { icon: SiHackerrank, href: "https://www.hackerrank.com/profile/prathamesht500", label: "HackerRank" },
  { icon: FiMail, href: "mailto:prathamesh8086@gmail.com", label: "Email" },
];

const colorConfig: Record<string, { border: string; text: string; bg: string }> = {
  cyan: { border: "border-cyan-400/20", text: "text-cyan-400", bg: "bg-cyan-400/10" },
  purple: { border: "border-purple-400/20", text: "text-purple-400", bg: "bg-purple-400/10" },
  indigo: { border: "border-indigo-400/20", text: "text-indigo-400", bg: "bg-indigo-400/10" },
};

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject || "Portfolio Contact",
          message: form.message,
          to_email: "prathamesht500@gmail.com",
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      toast.success("Message sent! Prathamesh will get back to you soon. 🚀");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      console.error("EmailJS error:", err);
      toast.error("Failed to send. Please try emailing directly at prathamesh8086@gmail.com");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase">
            Let&apos;s connect
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-400 text-sm mt-4 max-w-lg mx-auto">
            Open to internships, collaborations, and exciting opportunities. Drop a message and
            I&apos;ll get back to you!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact Cards */}
            {contactInfo.map((info, i) => {
              const c = colorConfig[info.color];
              return (
                <motion.a
                  key={info.label}
                  href={info.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ x: 5 }}
                  className={`flex items-center gap-4 glass border ${c.border} rounded-xl p-4 transition-all hover:${c.bg}`}
                >
                  <div className={`w-10 h-10 rounded-lg ${c.bg} border ${c.border} flex items-center justify-center flex-shrink-0`}>
                    <info.icon size={18} className={c.text} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">{info.label}</p>
                    <p className="text-white text-sm font-medium">{info.value}</p>
                  </div>
                </motion.a>
              );
            })}

            {/* Social Links */}
            <div>
              <p className="text-slate-500 text-xs uppercase tracking-wider mb-3">Find me on</p>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    title={label}
                    className="w-10 h-10 rounded-xl glass border border-cyan-400/20 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/40 transition-all"
                  >
                    <Icon size={16} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="glass border border-green-400/20 rounded-xl p-4"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400 font-semibold text-sm">Available for Hire</span>
              </div>
              <p className="text-slate-400 text-xs">
                Open to internships, part-time roles, and freelance projects. Response time: within
                24 hours.
              </p>
            </motion.div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="glass border border-cyan-400/15 rounded-2xl p-6 md:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-slate-400 text-xs uppercase tracking-wider mb-2 block">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/40 transition-all"
                  />
                </div>
                <div>
                  <label className="text-slate-400 text-xs uppercase tracking-wider mb-2 block">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/40 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 text-xs uppercase tracking-wider mb-2 block">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/40 transition-all"
                />
              </div>

              <div>
                <label className="text-slate-400 text-xs uppercase tracking-wider mb-2 block">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or project..."
                  required
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/40 transition-all resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={sending}
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(34,211,238,0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-neon py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20"
              >
                {sending ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <FiSend size={16} />
                    Send Message
                  </>
                )}
              </motion.button>

              <p className="text-slate-500 text-xs text-center">
                Message goes directly to{" "}
                <span className="text-cyan-400">prathamesht500@gmail.com</span>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
