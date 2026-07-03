"use client";

import React from "react";
import { Code, Layout, Server, Database, BrainCircuit, Terminal } from "lucide-react";
import { motion } from "framer-motion";

const techCategories = [
  {
    title: "Programming Languages",
    icon: Code,
    color: "text-blue-500",
    bgColor: "bg-blue-500/5",
    borderColor: "border-blue-500/10",
    skills: ["Python", "JavaScript", "SQL"],
  },
  {
    title: "Backend Development",
    icon: Server,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/5",
    borderColor: "border-emerald-500/10",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Databases & Storage",
    icon: Database,
    color: "text-amber-500",
    bgColor: "bg-amber-500/5",
    borderColor: "border-amber-500/10",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    title: "Artificial Intelligence",
    icon: BrainCircuit,
    color: "text-purple-500",
    bgColor: "bg-purple-500/5",
    borderColor: "border-purple-500/10",
    skills: ["Machine Learning", "OpenCV", "XGBoost", "TensorFlow"],
  },
  {
    title: "Frontend Development",
    icon: Layout,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/5",
    borderColor: "border-cyan-500/10",
    skills: ["React", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Developer Tools",
    icon: Terminal,
    color: "text-rose-500",
    bgColor: "bg-rose-500/5",
    borderColor: "border-rose-500/10",
    skills: ["Git", "GitHub", "Postman", "VS Code"],
  },
];

export default function TechStack() {
  return (
    <section id="skills" className="py-24 px-6 relative bg-background border-t border-card-border">
      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="flex flex-col mb-16">
          <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">02 / Expertise</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">Technical Tech Stack</h2>
          <div className="w-12 h-1 bg-accent rounded-full mt-4" />
        </div>

        {/* Tech Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`p-6 rounded-2xl glass-panel border border-card-border premium-glow relative overflow-hidden group hover:border-accent/20 transition-all duration-300`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-xl ${category.bgColor} border ${category.borderColor} ${category.color} group-hover:bg-accent/10 group-hover:text-accent group-hover:border-accent/20 transition-all duration-300`}>
                  <category.icon size={20} />
                </div>
                <h3 className="font-semibold text-foreground text-sm tracking-tight">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2 relative z-10">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg font-mono text-xs bg-background/50 border border-card-border text-foreground/80 hover:border-accent/30 hover:text-accent transition-all cursor-default select-none"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Top ambient color stripe on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
