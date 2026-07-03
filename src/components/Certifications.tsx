"use client";

import React from "react";
import { Award, Cpu, AwardIcon, Terminal } from "lucide-react";
import { motion } from "framer-motion";

const certs = [
  {
    title: "Internet of Things (Elite)",
    issuer: "NPTEL",
    desc: "Comprehensive coursework on sensory network interfaces, embedded systems architecture, and IoT cloud sync protocols.",
    icon: Cpu,
  },
  {
    title: "Cloud Computing (Elite)",
    issuer: "NPTEL",
    desc: "Practical study of distributed cloud infrastructure, microservices architecture, and serverless compute paradigms.",
    icon: Award,
  },
  {
    title: "Responsive Web Design",
    issuer: "NxtWave",
    desc: "Validation of CSS Flexbox, Grid, fluid typography, and multi-device viewport design patterns.",
    icon: AwardIcon,
  },
  {
    title: "Static Website Design",
    issuer: "NxtWave",
    desc: "Rigorous standards in HTML5 semantics, structural page setups, and search engine optimization (SEO) configurations.",
    icon: AwardIcon,
  },
  {
    title: "Structured Query Language (SQL)",
    issuer: "NxtWave",
    desc: "Relational constraints, complex subqueries, window functions, and indexing optimization strategies.",
    icon: Terminal,
  },
  {
    title: "Node.js (Backend Foundations)",
    issuer: "NxtWave",
    desc: "Event loop concurrency, request routing architectures, express middleware patterns, and database connectivity.",
    icon: Terminal,
  },
];

const workshops = [
  {
    title: "OpenCV Workshop",
    location: "PSG Tech, Coimbatore",
    desc: "Hands-on implementation of computer vision pipelines, contours detection, bilateral filters, and pixel manipulation.",
  },
  {
    title: "Thooral Hackathon",
    location: "PSG Tech, Coimbatore",
    desc: "Collaborative building and pitch execution of an automated technological solution within strict time limits.",
  },
];

const stats = [
  { val: "8+", label: "Projects Completed" },
  { val: "5+", label: "Technical Certifications" },
  { val: "2", label: "Major Academic Systems" },
  { val: "Yes", label: "Hackathon Participant" },
  { val: "Active", label: "AI Research Experience" },
  { val: "REST", label: "API Projects Designed" },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 relative bg-background border-t border-card-border overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">

        {/* Achievements Statistics Panel */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-24">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="p-6 rounded-2xl glass-panel border border-card-border text-center flex flex-col justify-center gap-2 group hover:border-accent/20 transition-all"
            >
              <span className="text-3xl font-extrabold text-accent group-hover:scale-105 transition-transform duration-300 font-sans">{stat.val}</span>
              <span className="text-xs sm:text-sm text-text-muted font-medium tracking-wide uppercase">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Certifications Grids */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Left Column: Certifications */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="flex flex-col mb-12">
              <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">06 / Badges</span>
              <h2 className="text-3xl font-bold tracking-tight mt-2 font-sans">Certifications</h2>
              <div className="w-12 h-1 bg-accent rounded-full mt-4" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certs.map((c, idx) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="p-6 rounded-2xl glass-panel border border-card-border flex flex-col gap-4 group hover:border-accent/20 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-accent/5 border border-accent/10 text-accent group-hover:bg-accent/10 transition-colors">
                      <c.icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-base tracking-tight">{c.title}</h3>
                      <span className="font-mono text-xs text-text-muted bg-foreground/5 border border-card-border px-1.5 py-0.5 rounded mt-1 inline-block">{c.issuer}</span>
                    </div>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">{c.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Workshops & Hackathons */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="flex flex-col mb-12">
              <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">07 / Forums</span>
              <h2 className="text-3xl font-bold tracking-tight mt-2 font-sans">Workshops & Events</h2>
              <div className="w-12 h-1 bg-accent rounded-full mt-4" />
            </div>

            <div className="flex flex-col gap-4">
              {workshops.map((w, idx) => (
                <motion.div
                  key={w.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="p-6 rounded-2xl glass-panel border border-card-border flex flex-col gap-3 group hover:border-accent/20 transition-all relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-accent/30 group-hover:bg-accent transition-colors" />

                  <div>
                    <h3 className="font-semibold text-foreground text-base tracking-tight">{w.title}</h3>
                    <span className="text-xs text-accent font-medium mt-1 inline-block">{w.location}</span>
                  </div>

                  <p className="text-sm text-text-muted leading-relaxed">{w.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
