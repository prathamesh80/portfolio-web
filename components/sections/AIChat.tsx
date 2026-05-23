"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiSend, FiUser, FiCpu, FiZap } from "react-icons/fi";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const suggestedQuestions = [
  "What projects has Prathamesh built?",
  "What is his tech stack?",
  "Tell me about his education",
  "What are his soft skills?",
  "Is he available for internships?",
  "What makes him unique as a developer?",
];

const PRATHAMESH_CONTEXT = `
You are an AI assistant for Prathamesh Thakur's portfolio website. Answer questions about Prathamesh based on the following information. Be friendly, professional, and enthusiastic about his skills.

PERSONAL INFO:
- Full Name: Prathamesh Thakur
- Email: prathamesh8086@gmail.com
- Phone: +91-8623032550
- LinkedIn: linkedin.com/in/prathameshthakur02/
- GitHub: github.com/prathamesh80
- HackerRank: hackerrank.com/profile/prathamesht500
- Currently pursuing B.Tech in Computer Science & Engineering at Walchand College of Engineering, Sangli (CGPA: 7.3, 2023-2026)
- He is an aspiring developer focused on delivering impactful software solutions through collaboration

TECHNICAL SKILLS:
- Languages: Java, Python, JavaScript, SQL
- Web Development: MERN Stack (MongoDB, Express.js, React, Node.js), HTML, CSS, Tailwind CSS, Next.js
- Databases: MySQL, Oracle, MongoDB
- Tools: Git, GitHub, VS Code, Postman, Vercel
- AI Tools: Claude by Anthropic, GitHub Copilot, Google Gemini
- Course Work: DSA, OOPs, DBMS, Git

PROJECTS:
1. SCORE-GO (Feb 2025 – May 2025): Personalized Cricket Scoring Website using Express.js, HTML, CSS, JavaScript, MongoDB. Automated cricket scoring reducing manual effort by 80%, handles 500+ matches, live streaming and detailed scorecards increasing user engagement by 75%.

2. Copy Catch (Sep 2025 – Dec 2025): Code Plagiarism Detection System using MySQL, Express.js, React, Node.js. Detects plagiarism in Python and Jupyter assignments using Jaccard, TF-IDF, Levenstein, and divergence-based similarity metrics. Supports bulk uploads, similarity visualization, and report generation.

3. Work Buddy (Nov 2024 – Jan 2025): Job Portal using MongoDB, Node.js, React, Express.js. Student-centric platform for internships, freelance gigs, and local part-time jobs with tailored job discovery and application tracking.

EDUCATION:
- B.Tech CSE, Walchand College of Engineering, Sangli — 7.3 CGPA (2023-2026)
- Diploma in Electrical Engineering, Government Polytechnic, Jalgaon — 70% (2020-2023)
- Class X, Maharana Pratap Vidyalay, Bhusawal — 86.50% (2019-2020)

POSITIONS & LEADERSHIP:
- Public Relations Officer, WCE ACM Student Chapter (Apr 2024 – Mar 2025): Led tech events, workshops, competitions; increased participation by 40%
- Management Team Member, EESA (Jun 2021 – Apr 2023): Engaged 100+ students in learning initiatives

ACHIEVEMENTS:
- Organised DSA Launchpad 5.0 — 2-day workshop on Sorting and Searching
- Submitted solution in Google Solution Challenge 2024 under Sustainable Development theme

SOFT SKILLS: Communication, Presentation, Teamwork, Problem-solving, Leadership, Event Management, Critical Thinking

INTERESTS: Cricket, Travelling, Offline Socializing, Spirituality, Music

UNIQUE TRAITS:
- AI-powered developer who uses Claude, Copilot, and Gemini to build faster and smarter
- Bridges electrical engineering background with software development
- Strong leadership + technical combination
- Available for internships and full-time opportunities

If asked about personal things like height, appearance, or things not in the data, respond humorously and say you only have professional information but can tell them he's definitely tall in terms of coding skills!
`;

export default function AIChat() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hey there! 👋 I'm Prathamesh's AI assistant. Ask me anything about him — his projects, skills, education, experience, or even fun stuff. I know him pretty well! 🚀",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const userMessage = text || input.trim();
    if (!userMessage || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          context: PRATHAMESH_CONTEXT,
        }),
      });

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || "Sorry, I couldn't process that. Try again!",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Oops! Something went wrong. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-chat" className="section-padding relative">
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase">
            Powered by Google Gemini
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2">
            Ask <span className="gradient-text">AI About Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-400 text-sm mt-4 max-w-lg mx-auto">
            Curious about Prathamesh? Ask the AI anything — projects, skills, background, or even
            fun questions. It knows him well!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass border border-cyan-400/20 rounded-2xl overflow-hidden"
        >
          {/* Chat Header */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-cyan-400/10 bg-cyan-400/5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
              <FiCpu size={14} className="text-white" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Prathamesh&apos;s AI Assistant</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400 text-xs">Online — Powered by Gemini</span>
              </div>
            </div>
            <div className="ml-auto flex items-center gap-1.5 text-xs text-slate-500">
              <FiZap size={12} className="text-yellow-400" />
              AI-Powered
            </div>
          </div>

          {/* Messages */}
          <div className="h-80 overflow-y-auto p-5 space-y-4 scrollbar-thin">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.role === "user"
                        ? "bg-gradient-to-br from-cyan-400 to-purple-500"
                        : "bg-gradient-to-br from-purple-500 to-indigo-600"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <FiUser size={12} className="text-white" />
                    ) : (
                      <FiCpu size={12} className="text-white" />
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed chat-bubble ${
                      msg.role === "user"
                        ? "bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-400/20 text-white rounded-tr-sm"
                        : "glass border border-white/5 text-slate-300 rounded-tl-sm"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Loading indicator */}
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                  <FiCpu size={12} className="text-white" />
                </div>
                <div className="glass border border-white/5 px-4 py-3 rounded-2xl rounded-tl-sm">
                  <div className="flex gap-1.5 items-center">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                        className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          <div className="px-5 py-3 border-t border-white/5">
            <p className="text-slate-500 text-xs mb-2">Suggested questions:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  disabled={loading}
                  className="text-xs px-3 py-1.5 rounded-full glass border border-cyan-400/15 text-cyan-400/80 hover:text-cyan-400 hover:border-cyan-400/30 transition-all disabled:opacity-40"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="px-5 py-4 border-t border-white/5">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Ask anything about Prathamesh..."
                disabled={loading}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/40 focus:bg-white/8 transition-all disabled:opacity-50"
              />
              <motion.button
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <FiSend size={16} />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
