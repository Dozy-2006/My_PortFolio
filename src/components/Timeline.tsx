"use client";

import React from "react";
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Timeline() {
  return (
    <>
      {/* EXPERIENCE SECTION */}
      <section id="experience" className="py-24 px-6 relative bg-background border-t border-card-border">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex flex-col mb-12">
            <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">04 / History</span>
            <h2 className="text-3xl font-bold tracking-tight mt-2 font-sans">Experience</h2>
            <div className="w-12 h-1 bg-accent rounded-full mt-4" />
          </div>

          {/* Experience timeline line */}
          <div className="relative pl-8 border-l-2 border-timeline-line flex flex-col gap-12 ml-4">
            
            {/* Timeline Item 1 */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              {/* Bullet */}
              <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-background border-2 border-accent flex items-center justify-center text-accent">
                <Briefcase size={12} />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-foreground">Backend Intern</h3>
                  <span className="px-2.5 py-1 rounded-full font-mono text-xs bg-accent/5 border border-accent/15 text-accent font-semibold flex items-center gap-1.5">
                    <Calendar size={10} />
                    Academic Term
                  </span>
                </div>

                <span className="text-base font-semibold text-text-muted">Administrative Workflow Automation System</span>

                {/* Responsibilities list */}
                <ul className="mt-4 flex flex-col gap-2.5">
                  {[
                    "Designed cloud-integrated backend systems utilizing Node.js, Express.js, and MongoDB.",
                    "Developed strict Role-Based Access Control (RBAC) authentication routes for organizational members.",
                    "Built modular REST APIs executing granular forms data validations.",
                    "Automated background processing pipelines using node-cron for database cleanup.",
                    "Integrated Google Sheets API to synchronize live records without database write blockages."
                  ].map((resp, idx) => (
                    <li key={idx} className="text-sm sm:text-base text-text-muted leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" className="py-24 px-6 relative bg-background border-t border-card-border">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex flex-col mb-12">
            <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">05 / Studies</span>
            <h2 className="text-3xl font-bold tracking-tight mt-2 font-sans">Education</h2>
            <div className="w-12 h-1 bg-accent rounded-full mt-4" />
          </div>

          {/* Education timeline line */}
          <div className="relative pl-8 border-l-2 border-timeline-line flex flex-col gap-12 ml-4">
            
            {/* Education Item 1 */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              {/* Bullet */}
              <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-background border-2 border-accent flex items-center justify-center text-accent">
                <GraduationCap size={12} />
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-foreground">Bachelor of Technology</h3>
                  <span className="px-2.5 py-1 rounded-full font-mono text-xs bg-emerald-500/5 border border-emerald-500/15 text-emerald-500 font-bold">
                    CGPA: 7.80
                  </span>
                </div>

                <span className="text-base font-semibold text-text-muted flex items-center gap-1.5">
                  National Engineering College
                </span>

                <span className="text-sm text-text-muted font-mono flex items-center gap-1.5">
                  <MapPin size={12} />
                  Kovilpatti, Tamil Nadu
                </span>

                <p className="text-sm sm:text-base text-text-muted leading-relaxed mt-2">
                  Pursuing a Bachelor's degree in <strong className="text-foreground/90 font-semibold">Artificial Intelligence and Data Science</strong> with a strong foundation in machine learning, data structures, algorithms, and database management. Gained practical experience in full-stack web development using Node.js, Express.js, HTML, CSS, SQL, MongoDB, and RESTful APIs through academic projects and hands-on development. Continuously enhancing problem-solving and software engineering skills while preparing for a career as a <strong className="text-foreground/90 font-semibold">Full Stack Developer</strong>.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
