"use client";

import React from "react";
import { Server, Database, Code2, Globe, Cpu, BrainCircuit, Target } from "lucide-react";
import { motion } from "framer-motion";

const cards = [
  {
    title: "Backend Developer",
    desc: "Designing clean and scalable server architecture, robust RESTful APIs, and efficient background worker tasks.",
    icon: Server,
    color: "from-blue-500/10 to-indigo-500/5",
  },
  {
    title: "Full Stack Developer",
    desc: "Connecting pixel-perfect dynamic frontends built in React with secure, performant Node.js/Flask backends.",
    icon: Globe,
    color: "from-purple-500/10 to-blue-500/5",
  },
  {
    title: "AI & DS Student",
    desc: "Rigorous academic foundations in probability, statistical modeling, algorithmic structures, and large datasets.",
    icon: BrainCircuit,
    color: "from-teal-500/10 to-emerald-500/5",
  },
  {
    title: "REST API Developer",
    desc: "Enforcing strict schema validation, security headers, standardized JSON structures, and complete documentation.",
    icon: Code2,
    color: "from-rose-500/10 to-pink-500/5",
  },
  {
    title: "Database Enthusiast",
    desc: "Optimizing relational schemas, indices, and aggregations using PostgreSQL, MySQL, and MongoDB.",
    icon: Database,
    color: "from-amber-500/10 to-yellow-500/5",
  },
  {
    title: "Machine Learning Enthusiast",
    desc: "Training forecasting algorithms, tabular regression engines, and applying computer vision (OpenCV).",
    icon: Cpu,
    color: "from-sky-500/10 to-cyan-500/5",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative bg-background border-t border-card-border overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Title */}
        <div className="flex flex-col mb-16">
          <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">01 / Profile</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">About Me</h2>
          <div className="w-12 h-1 bg-accent rounded-full mt-4" />
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Summary */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-base sm:text-lg text-text-muted font-sans leading-relaxed">
            <p>
              I am an <strong className="text-foreground">Artificial Intelligence & Data Science undergraduate</strong> at National Engineering College with hands-on experience in full-stack web development.
            </p>
            <p>
              My passion lies in <strong className="text-foreground">Backend Development and Artificial Intelligence</strong>. I thrive on building APIs that require structural design, rigorous validation, optimization, and scaling. I enjoy working on the logical infrastructure that powers web applications.
            </p>
            <p>
              Whether it is architecting SQL schemas, automating workflows via background scripts, building real-time validation layers, or running predictive stock models with XGBoost, I seek to solve problems with clean architecture and efficient code.
            </p>

            {/* Current Goal Box */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-6 p-6 rounded-2xl glass-panel border border-accent/20 bg-accent/5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Target size={64} className="text-accent" />
              </div>
              <div className="flex gap-3 items-start">
                <div className="p-2 rounded-lg bg-accent/10 border border-accent/20 text-accent mt-0.5">
                  <Target size={16} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm tracking-tight">Current Goal</h3>
                  <p className="mt-2 text-xs sm:text-sm text-text-muted leading-relaxed">
                    Seeking Software Engineer, Backend Developer, or Full Stack Developer opportunities where I can contribute to scalable software while continuously improving my engineering skills.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`p-6 rounded-2xl glass-panel border border-card-border bg-gradient-to-br ${card.color} flex flex-col gap-4 group hover:border-accent/30 transition-all`}
              >
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-background border border-card-border text-accent group-hover:bg-accent/15 group-hover:text-accent transition-all duration-300">
                    <card.icon size={20} />
                  </div>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/20 group-hover:bg-accent transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm tracking-tight">{card.title}</h3>
                  <p className="mt-2 text-xs text-text-muted leading-relaxed">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
